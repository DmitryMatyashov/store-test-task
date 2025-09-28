import { Tag } from "antd";

interface CategoryColorProps {
  category: string;
}

const CategoryColor: React.FC<CategoryColorProps> = ({ category }) => {
  const getCategoryColor = (cat: string) => {
    const colors = { electronics: "blue", clothes: "green", food: "orange" };
    return colors[cat as keyof typeof colors] || "default";
  };

  const getCategoryName = (cat: string) => {
    const names = {
      electronics: "Электроника",
      clothes: "Одежда",
      food: "Еда",
    };
    return names[cat as keyof typeof names] || cat;
  };

  const colorCategory = getCategoryColor(category);
  const correctCategory = getCategoryName(category);
  return (
    <>
      <Tag color={colorCategory} style={{ fontSize: 12, width: "fit-content" }}>
        {correctCategory}
      </Tag>
    </>
  );
};

export default CategoryColor;
