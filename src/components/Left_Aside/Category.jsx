import { use } from "react";
import CategoryLink from "./CategoryLink";

const data = async () => {
  const res = await fetch('/categories.json')
  return res.json()
}
const dataPromice = data();

const Category = () => {
  const categoryData = use(dataPromice)
  return (
    <div className="mt-4">
      {
        categoryData.map(category => {
          return(
            <div key={category.id}>
            <CategoryLink to={`category/${category.id}`} className='text-[20px] font-medium text-accent btn w-full mb-1 bg-base-100 border-0 shadow-none justify-start '>{category.name}</CategoryLink>
            </div>
          )
        })
      }
    </div>
  )
}

export default Category