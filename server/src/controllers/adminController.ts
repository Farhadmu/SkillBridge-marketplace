import { Request, Response } from 'express';
import Service from '../models/Service';
import User from '../models/User';
import Review from '../models/Review';
import Contact from '../models/Contact';

export const getPlatformStats = async (_req: Request, res: Response) => {
  try {
    const [totalUsers, totalServices, totalReviews, totalMessages, categoryBreakdownRaw, averageRatingResult] =
      await Promise.all([
        User.countDocuments(),
        Service.countDocuments(),
        Review.countDocuments(),
        Contact.countDocuments(),
        Service.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
        Service.aggregate([{ $group: { _id: null, avg: { $avg: '$rating' } } }]),
      ]);

    const categoryBreakdown = categoryBreakdownRaw.map((item) => ({
      category: item._id,
      count: item.count,
    }));

    res.json({
      totalUsers,
      totalServices,
      totalReviews,
      totalMessages,
      averageRating: averageRatingResult[0]?.avg ? Number(averageRatingResult[0].avg.toFixed(2)) : 0,
      categoryBreakdown,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch platform stats', error });
  }
};

export const getAllServicesAdmin = async (_req: Request, res: Response) => {
  try {
    const services = await Service.find()
      .populate('freelancerId', 'name email')
      .sort({ createdAt: -1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch services', error });
  }
};

export const getAllUsersAdmin = async (_req: Request, res: Response) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error });
  }
};

export const getContactMessages = async (_req: Request, res: Response) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch messages', error });
  }
};

// Admins can delete any service regardless of ownership.
export const adminDeleteService = async (req: Request, res: Response) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    await service.deleteOne();
    res.json({ message: 'Service removed by admin' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete service', error });
  }
};

// Admins can remove a user account (and their listed services), but never another admin.
export const adminDeleteUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot delete an admin account' });
    }
    await Service.deleteMany({ freelancerId: user._id });
    await user.deleteOne();
    res.json({ message: 'User removed by admin' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user', error });
  }
};
