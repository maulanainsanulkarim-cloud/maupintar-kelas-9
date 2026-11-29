import serverless from 'serverless-http';
import app from '../../server/app.ts';

const baseHandler = serverless(app);

export const handler = async (event: any, context: any) => {
  if (event && typeof event.path === 'string' && event.path.startsWith('/.netlify/functions/api')) {
    event.path = '/api' + event.path.slice('/.netlify/functions/api'.length);
  }
  if (event && typeof event.rawPath === 'string' && event.rawPath.startsWith('/.netlify/functions/api')) {
    event.rawPath = '/api' + event.rawPath.slice('/.netlify/functions/api'.length);
  }
  return baseHandler(event, context);
};
