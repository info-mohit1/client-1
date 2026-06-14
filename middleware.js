import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// Matrix dictionary defining the exact boundaries for restricted access node scopes
const evaluateRestrictedAccessRouteScope = createRouteMatcher([
  '/add-room(.*)',
  '/my-listings(.*)',
  '/my-bookings(.*)',
]);

/**
 * Universal Security Gatekeeper - Intercepts inbound execution contexts to secure private endpoints
 */
export default clerkMiddleware(async (cryptographicAuthenticationHandler, inboundNetworkRequest) => {
  
  // Verify if the current target path context intersects with defined private node boundaries
  if (evaluateRestrictedAccessRouteScope(inboundNetworkRequest)) {
    
    // Enforce synchronous protection layers. Unauthenticated traffic is instantly re-routed safely
    await cryptographicAuthenticationHandler.protect();
  }
});

export const config = {
  // Absolute compilation regex map filtering performance assets and internal pipelines out of middleware tracking
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)'
  ],
};