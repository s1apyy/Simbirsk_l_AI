import MainLayout from "../layouts/MainLayout";
import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";

function HomePage() {
  return (
    <MainLayout>
      <Hero />
      <Categories />
    </MainLayout>
  );
}

export default HomePage;


/* 
запуск 
cmd /c "npm run dev" 
*/