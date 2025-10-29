
type Props = {
  title: string
  value: string | number
}

export default function StatsCard({ title, value }: Props) {
  return (
    <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center items-center text-center">
      <div className="text-sm font-medium text-gray-500">{title}</div>
      <div className="mt-3 text-3xl font-semibold text-gray-900">{value}</div>
    </div>
  )
}
