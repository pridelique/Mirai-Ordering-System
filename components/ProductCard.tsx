export default function ProductCard({ name }: { name: string }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl text-white text-sm hover:scale-105 transition">
      {name}
    </div>
  )
}