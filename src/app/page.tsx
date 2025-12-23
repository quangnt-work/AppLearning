import { supabase } from "@/lib/supabase";

// 1. Định nghĩa kiểu dữ liệu (TypeScript)
type Course = {
  id: number;
  title: string;
  description: string;
  created_at: string;
};

// 2. Hàm lấy dữ liệu từ Supabase
async function getCourses() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    console.error("Lỗi lấy data:", error);
    return [];
  }
  return courses as Course[];
}

// 3. Component chính (Server Component - mặc định trong Next.js App Router)
export default async function Home() {
  const courses = await getCourses();

  return (
    <main className="min-h-screen p-10 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-600">
        Danh sách khóa học (E-learning)
      </h1>

      {/* Grid hiển thị khóa học */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {courses.map((course) => (
          <div 
            key={course.id} 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-200"
          >
            <div className="h-40 bg-gray-200 rounded mb-4 flex items-center justify-center text-gray-400">
              {/* Chỗ này sau này để ảnh thumbnail */}
              [Thumbnail]
            </div>
            <h2 className="text-xl font-semibold mb-2 text-gray-800">{course.title}</h2>
            <p className="text-gray-600 line-clamp-2">{course.description}</p>
            
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors">
              Vào học ngay
            </button>
          </div>
        ))}
      </div>
      
      {courses.length === 0 && (
        <p className="text-center text-gray-500">Chưa có khóa học nào.</p>
      )}
    </main>
  );
}