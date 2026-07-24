import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/common/Card';

const DashboardSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div className="space-y-3">
          <div className="h-8 w-64 bg-gray-200 rounded-md"></div>
          <div className="h-4 w-40 bg-gray-200 rounded-md"></div>
        </div>
        <div className="h-10 w-32 bg-gray-200 rounded-xl"></div>
      </div>

      {/* KPI Cards Skeleton */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border-gray-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-4 w-24 bg-gray-200 rounded-md"></div>
                <div className="h-10 w-10 bg-gray-100 rounded-xl"></div>
              </div>
              <div className="h-8 w-20 bg-gray-200 rounded-md mb-2"></div>
              <div className="h-4 w-32 bg-gray-100 rounded-md"></div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid gap-4 md:grid-cols-7 lg:grid-cols-7">
        <div className="md:col-span-5 lg:col-span-5 h-[350px]">
          <Card className="h-full border-gray-100">
            <CardHeader>
              <div className="h-5 w-40 bg-gray-200 rounded-md mb-2"></div>
              <div className="h-4 w-60 bg-gray-100 rounded-md"></div>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full bg-gray-100/50 rounded-xl mt-4"></div>
            </CardContent>
          </Card>
        </div>
        
        <div className="md:col-span-2 lg:col-span-2 h-[350px] flex flex-col gap-4">
          <Card className="h-1/2 border-gray-100">
            <CardHeader className="pb-2">
              <div className="h-5 w-28 bg-gray-200 rounded-md"></div>
            </CardHeader>
            <CardContent className="flex items-center justify-center p-4">
              <div className="h-24 w-24 rounded-full border-8 border-gray-100"></div>
            </CardContent>
          </Card>
          <Card className="h-1/2 border-gray-100">
            <CardHeader className="pb-2">
              <div className="h-5 w-32 bg-gray-200 rounded-md"></div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 p-4">
               {[1, 2, 3].map(i => (
                 <div key={i} className="h-4 w-full bg-gray-100 rounded-md"></div>
               ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Row Skeleton */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-3">
         <Card className="border-gray-100 h-[300px]">
           <CardHeader>
             <div className="flex justify-between items-center">
               <div className="h-5 w-32 bg-gray-200 rounded-md"></div>
               <div className="h-4 w-16 bg-gray-100 rounded-md"></div>
             </div>
           </CardHeader>
           <CardContent className="space-y-4">
             {[1, 2, 3, 4].map(i => (
               <div key={i} className="flex gap-3 items-center">
                  <div className="h-10 w-10 bg-gray-200 rounded-full shrink-0"></div>
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-1/2 bg-gray-200 rounded-md"></div>
                    <div className="h-3 w-3/4 bg-gray-100 rounded-md"></div>
                  </div>
               </div>
             ))}
           </CardContent>
         </Card>
         <Card className="border-gray-100 h-[300px]">
            <CardHeader>
               <div className="h-5 w-24 bg-gray-200 rounded-md"></div>
            </CardHeader>
            <CardContent className="space-y-6 ml-4">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex gap-4 items-center">
                    <div className="h-8 w-8 bg-gray-200 rounded-full shrink-0"></div>
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-full bg-gray-200 rounded-md"></div>
                      <div className="h-3 w-1/3 bg-gray-100 rounded-md"></div>
                    </div>
                 </div>
               ))}
            </CardContent>
         </Card>
         <Card className="border-gray-100 h-[300px]">
            <CardHeader>
               <div className="h-5 w-28 bg-gray-200 rounded-md"></div>
            </CardHeader>
            <CardContent>
               <div className="grid grid-cols-2 gap-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-24 bg-gray-100 rounded-xl"></div>
                  ))}
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
