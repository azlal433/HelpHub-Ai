const SkeletonCard = () => (
  <div className="bg-white border border-gray-100 rounded-[56px] p-12 animate-pulse space-y-8">
    <div className="flex gap-4">
      <div className="w-24 h-8 bg-gray-100 rounded-full"></div>
      <div className="w-24 h-8 bg-gray-100 rounded-full"></div>
    </div>
    <div className="h-10 bg-gray-100 rounded-2xl w-3/4"></div>
    <div className="space-y-3">
      <div className="h-4 bg-gray-100 rounded-full w-full"></div>
      <div className="h-4 bg-gray-100 rounded-full w-5/6"></div>
    </div>
    <div className="pt-8 border-t border-gray-50 flex justify-between">
      <div className="flex gap-4">
        <div className="w-12 h-12 bg-gray-100 rounded-2xl"></div>
        <div className="w-24 h-12 bg-gray-100 rounded-2xl"></div>
      </div>
      <div className="w-32 h-12 bg-gray-100 rounded-2xl"></div>
    </div>
  </div>
);

export default SkeletonCard;