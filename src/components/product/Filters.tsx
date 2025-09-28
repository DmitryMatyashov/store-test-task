import React from "react";
import { Button, Space, Dropdown, Typography } from "antd";
import { SortAscendingOutlined, SortDescendingOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { useQueryParams } from "../../hooks/useQueryParams";
import type { FiltersState } from "../../types";

const { Title } = Typography;

const Filters: React.FC = () => {
  const { getParams, updateParams } = useQueryParams();
  const { sortBy, sortOrder } = getParams();

  const toggleSortOrder = () => {
    const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
    updateParams({
      sortOrder: newSortOrder,
      page: 1,
    });
  };

  const handleSortClick: MenuProps["onClick"] = (e) => {
    updateParams({
      sortBy: e.key as FiltersState["sortBy"],
      page: 1,
    });
  };

  const getSortButtonText = () => {
    switch (sortBy) {
      case "id":
        return "новизне";
      case "name":
        return "названию";
      case "price":
        return "цене";
      default:
        return "новизне";
    }
  };

  const getSortDisplayText = () => {
    const orderText = sortOrder === "asc" ? "возрастанию" : "убыванию";

    switch (sortBy) {
      case "id":
        return sortOrder === "desc" ? "Сначала новые" : "Сначала старые";
      case "name":
        return `По названию (${orderText})`;
      case "price":
        return `По цене (${orderText})`;
      default:
        return "По новизне";
    }
  };

  const getSortIcon = () => {
    return sortOrder === "asc" ? <SortAscendingOutlined /> : <SortDescendingOutlined />;
  };

  const sortItems: MenuProps["items"] = [
    {
      key: "id",
      label: "По новизне",
    },
    {
      key: "name",
      label: "По названию",
    },
    {
      key: "price",
      label: "По цене",
    },
  ];

  return (
    <div className="filters">
      <Title level={4} style={{ margin: 0, flexShrink: 0 }}>
        Товары
      </Title>

      <Space wrap>
        <Button
          icon={getSortIcon()}
          onClick={toggleSortOrder}
          type="primary"
          style={{
            borderRadius: "6px",
          }}
        >
          {getSortDisplayText()}
        </Button>

        <Dropdown
          menu={{
            items: sortItems,
            onClick: handleSortClick,
            selectedKeys: [sortBy || "id"],
          }}
          placement="bottomRight"
        >
          <Button type="default">Сортировать по: {getSortButtonText()}</Button>
        </Dropdown>
      </Space>
    </div>
  );
};

export default Filters;
