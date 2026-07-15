import { Request, Response } from 'express';
import Contact from '../models/Contact';

export const submitContact = async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const contact = await Contact.create({ name, email, subject, message });
    res.status(201).json({ message: 'Your message has been sent. We will get back to you soon.', contact });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit message', error });
  }
};
