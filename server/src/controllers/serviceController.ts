import { Request, Response } from 'express';
import Service from '../models/Service';

export const getServices = async (req: Request, res: Response) => {
  try {
    const { search, category, sort, page = '1', limit = '12', minPrice, maxPrice } = req.query;
    const filters: Record<string, any> = {};

    if (search && typeof search === 'string') {
      filters.$or = [
        { title: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
        { fullDescription: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && typeof category === 'string' && category.toLowerCase() !== 'all') {
      filters.category = category;
    }

    if (minPrice && typeof minPrice === 'string') {
      filters.price = { ...(filters.price || {}), $gte: Number(minPrice) };
    }

    if (maxPrice && typeof maxPrice === 'string') {
      filters.price = { ...(filters.price || {}), $lte: Number(maxPrice) };
    }

    const sortOptions: Record<string, 1 | -1> = { createdAt: -1 };
    if (sort === 'price_asc') sortOptions.price = 1;
    else if (sort === 'price_desc') sortOptions.price = -1;
    else if (sort === 'rating') sortOptions.rating = -1;

    const pageNumber = Math.max(1, Number(page));
    const pageSize = Math.max(1, Math.min(50, Number(limit)));
    const total = await Service.countDocuments(filters);
    const services = await Service.find(filters)
      .sort(sortOptions)
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    res.json({ total, page: pageNumber, pages: Math.ceil(total / pageSize), services });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch services', error });
  }
};

export const getMyServices = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const services = await Service.find({ freelancerId: userId }).sort({ createdAt: -1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch user services', error });
  }
};

export const getServiceById = async (req: Request, res: Response) => {
  try {
    const service = await Service.findById(req.params.id).populate('freelancerId', 'name email profileImage');
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch service', error });
  }
};

export const createService = async (req: Request, res: Response) => {
  try {
    const service = await Service.create({ ...req.body, freelancerId: (req as any).user?.id });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create service', error });
  }
};

export const deleteService = async (req: Request, res: Response) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    const requester = (req as any).user;
    const isOwner = service.freelancerId.toString() === requester?.id;
    const isAdmin = requester?.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await service.deleteOne();
    res.json({ message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete service', error });
  }
};

export const getPlatformStats = async (_req: Request, res: Response) => {
  try {
    const totalServices = await Service.countDocuments();
    const categoryAgg = await Service.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const ratingAgg = await Service.aggregate([
      { $group: { _id: null, avgRating: { $avg: '$rating' } } },
    ]);

    res.json({
      totalServices,
      averageRating: ratingAgg[0]?.avgRating ? Number(ratingAgg[0].avgRating.toFixed(2)) : 0,
      categoryBreakdown: categoryAgg.map((item) => ({ category: item._id, count: item.count })),
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stats', error });
  }
};
