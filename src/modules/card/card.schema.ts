import { Schema } from 'mongoose';
import { Card } from './card.types';

const cardSchema = new Schema<Card>({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  link: {
    type: String,
    required: true,
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  likes: {
    type: [Schema.Types.ObjectId],
    ref: 'user',
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

cardSchema.set('toJSON', {
  transform: (_doc, ret) => {
    const { __v, ...card } = ret;
    return card;
  },
});

export default cardSchema;
