import { Request, Response } from 'express';
import Newsletter from '../models/Newsletter';

export const subscribe = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const existing = await Newsletter.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(200).json({ message: 'You are already subscribed.' });
    }

    await Newsletter.create({ email });
    res.status(201).json({ message: 'Subscribed successfully. Welcome aboard!' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to subscribe', error });
  }
};
