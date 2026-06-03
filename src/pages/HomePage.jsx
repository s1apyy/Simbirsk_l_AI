import MainLayout from "../layouts/MainLayout";
import Hero from "../components/Hero/Hero";
import Advantages from "../components/Advantages/Advantages";
import Categories from "../components/Categories/Categories";

function HomePage() {
  return (
    <MainLayout>
      <Hero />
      <Advantages />
      <Categories />
    </MainLayout>
  );
}

export default HomePage;


/* 
запуск 
cmd /c "npm run dev" 
*/