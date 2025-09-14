const Song = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params; // ✅ await params

  return <div className="text-white text-2xl">{id}</div>;
};

export default Song;
