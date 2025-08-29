const ContentManagement = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ someId: string }>;
}) => {
  const { id } = await params;

  console.log("here", searchParams, id);

  return (
    <div className="mb-16">
      <h1 className="text-center font-bold my-10 text-2xl">
        Content Management
      </h1>
      {/* All Modules list related to course */}
    </div>
  );
};

export default ContentManagement;
