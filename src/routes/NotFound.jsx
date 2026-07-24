import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

const NotFound = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="text-center space-y-5">
        <h1 className="text-9xl font-extrabold tracking-tight text-gray-200">404</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Page not found</h2>
          <p className="text-gray-500">Sorry, we couldn't find the page you're looking for.</p>
        </div>
        <Link to="/">
          <Button size="lg" className="mt-8">Go back home</Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
