import { queryResolvers } from './queryResolvers.js';
import { mutationResolvers } from './mutationResolvers.js';

// Combined resolvers
export const resolvers = {
  Query: queryResolvers,
  Mutation: mutationResolvers
};
