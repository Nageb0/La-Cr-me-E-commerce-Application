import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function ProductCardSkeleton() {
  return (
    <div className="group relative flex flex-col bg-white dark:bg-dark-color rounded-2xl p-0.5 md:p-2 xl:p-3 shadow-sm border border-gray-100 dark:border-0 h-[250px] md:h-[300px] xl:h-[425px] w-[135px] md:w-[190px] xl:w-[280px]">
      
      {/* Image skeleton with badges */}
      <div className="relative aspect-square overflow-hidden rounded-2xl mb-4">
        <Skeleton 
          className="w-full h-full"
          borderRadius="1rem"
        />

        {/* Heart icon skeleton */}
        <div className="absolute top-1 left-1 md:top-1.5 xl:top-4 xl:left-4 md:left-1.5">
          <Skeleton 
            circle 
            width={28}
            height={28}
            className="md:w-8 md:h-8 xl:w-10 xl:h-10"
          />
        </div>

        {/* Availability badge skeleton */}
        <div className="absolute top-1 right-1 xl:top-4 xl:right-4 md:top-2 md:right-2">
          <Skeleton 
            width={70}
            height={24}
            borderRadius="0.5rem"
            className="md:w-20 xl:w-24 xl:h-7"
          />
        </div>
      </div>

      {/* Text content skeleton */}
      <div className="flex flex-col px-2 mb-3">
        <Skeleton 
          count={2}
          className="text-[13px] md:text-[17px] xl:text-lg mb-1"
          height={16}
        />
        <Skeleton 
          width="60%"
          height={12}
          className="xl:h-3.5 mt-1"
        />
      </div>

      {/* Price and button skeleton */}
      <div className="flex items-center justify-between px-2 mt-auto relative">
        <div className="flex items-baseline gap-1">
          <Skeleton 
            width={50}
            height={20}
            className="md:w-16! xl:w-20! xl:h-6!"
          />
        </div>

        {/* Arrow button skeleton */}
        <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2">
          <Skeleton 
            circle
            width={32}
            height={32}
            className="md:w-10! md:h-10! xl:w-14! xl:h-14!"
          />
        </div>
      </div>
    </div>
  );
}