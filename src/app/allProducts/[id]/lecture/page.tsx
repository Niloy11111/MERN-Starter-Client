import Navbar from "@/components/shared/Navbar";

const LecturePage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ someId: string }>;
}) => {
  const query = await searchParams;

  const { id } = await params;

  return (
    <div>
      <Navbar />

      <section className="customWidth">Lorem, ipsum dolor.</section>
    </div>
  );
};

export default LecturePage;
