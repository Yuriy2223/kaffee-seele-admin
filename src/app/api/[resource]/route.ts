import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Review from '@/models/Review';
import CoffeeOrigin from '@/models/CoffeeOrigin';
import UpcomingEvent from '@/models/UpcomingEvent';
import BaristaRecommend from '@/models/BaristaRecommend';
import CoffeeMenu from '@/models/CoffeeMenu';
import CoffeeQuiz from '@/models/CoffeeQuiz';
import ContactRequest from '@/models/ContactRequest';
import DessertMenu from '@/models/DessertMenu';
import TeamMember from '@/models/TeamMember';
import Hero from '@/models/Hero';
import About from '@/models/About';
import Gallery from '@/models/Gallery';
import Contacts from '@/models/Contacts';
import mongoose from 'mongoose';

const models: { [key: string]: mongoose.Model<any> } = {
  reviews: Review,
  'coffee-origins': CoffeeOrigin,
  events: UpcomingEvent,
  'barista-recommendations': BaristaRecommend,
  'coffee-menu': CoffeeMenu,
  'dessert-menu': DessertMenu,
  quiz: CoffeeQuiz,
  'contact-requests': ContactRequest,
  'team-members': TeamMember,
  hero: Hero,
  about: About,
  gallery: Gallery,
  contacts: Contacts,
};

async function getModel(resource: string) {
  await dbConnect();
  const model = models[resource];
  if (!model) throw new Error(`Model for ${resource} not found`);
  return model;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const { resource } = await params;
    const model = await getModel(resource);
    const { searchParams } = new URL(request.url);

    const sort = JSON.parse(searchParams.get('sort') || '["createdAt", "DESC"]');
    const range = JSON.parse(searchParams.get('range') || '[0, 9]');
    const filter = JSON.parse(searchParams.get('filter') || '{}');

    const [field, order] = sort;
    const [start, end] = range;
    const limit = end - start + 1;

    const mongoFilter: any = {};
    Object.keys(filter).forEach((key) => {
      if (typeof filter[key] === 'string') {
        mongoFilter[key] = { $regex: filter[key], $options: 'i' };
      } else {
        mongoFilter[key] = filter[key];
      }
    });

    const items = await model
      .find(mongoFilter)
      .sort({ [field]: order === 'ASC' ? 1 : -1 })
      .skip(start)
      .limit(limit);

    const total = await model.countDocuments(mongoFilter);

    const response = NextResponse.json(items);
    response.headers.set('Content-Range', `${resource} ${start}-${end}/${total}`);
    response.headers.set('Access-Control-Expose-Headers', 'Content-Range');
    
    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const { resource } = await params;
    const model = await getModel(resource);
    const body = await request.json();
    const item = await model.create(body);
    return NextResponse.json(item);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
