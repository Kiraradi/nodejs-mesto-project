import mongoose from 'mongoose';
import { Card } from './card.types';
import cardSchema from './card.schema';

export default mongoose.model<Card>('card', cardSchema);
