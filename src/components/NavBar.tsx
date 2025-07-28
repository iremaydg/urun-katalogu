import React from "react";
import { Menu } from "antd";
import type { MenuProps } from "antd";
import "./NavBar.css";

interface NavBarProps {
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
}

const { SubMenu } = Menu;

const categories = [
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing",
];

const NavBar: React.FC<NavBarProps> = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="navbar">
      <div className="logo">🛍 MyShop</div>
      <div className="navbar-ortakısım">
        <Menu mode="horizontal" selectedKeys={[selectedCategory]}>
          <Menu.Item key="home">Anasayfa</Menu.Item>

          <SubMenu key="products" title="Ürünler">
            {categories.map((cat) => (
              <Menu.Item key={cat} onClick={() => setSelectedCategory(cat)}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </Menu.Item>
            ))}
          </SubMenu>
          <Menu.Item>İletişim</Menu.Item>
          <Menu.Item>S.S.S</Menu.Item>
        </Menu>
      </div>

      <div className="navbar-sonkısım">
        <Menu mode="horizontal">
          <Menu.Item>Anasayfa</Menu.Item>
        </Menu>
      </div>
    </div>
  );
};

export default NavBar;
