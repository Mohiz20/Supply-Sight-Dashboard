import { createYoga, createSchema } from 'graphql-yoga';
import { typeDefs } from './schema/typeDefs.js';
import { resolvers } from './resolvers/index.js';
import { createCorsServer } from './server/cors.js';

// Create GraphQL Yoga server
const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: '/graphql',
  landingPage: true
});

// Create HTTP server with CORS support
const server = createCorsServer(yoga);

// Start server
const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`✅ SupplySight GraphQL server ready at http://localhost:${PORT}/graphql`);
});