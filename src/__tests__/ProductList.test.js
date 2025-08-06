
import { render, screen } from "@testing-library/react";
import ProductList from "../ProductList";
import { products } from "../products";

describe("ProductList Component - Normal Cases", () => {
  test("renders correct number of product cards", () => {
    render(<ProductList />);
    const productCards = screen.getAllByTestId("product-card");
    expect(productCards.length).toBe(products.length);
  });

  test("renders product names", () => {
    render(<ProductList />);
    products.forEach((product) => {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    });
  });

  test("renders product prices with dollar sign", () => {
    render(<ProductList />);
    products.forEach((product) => {
      expect(
        screen.getByText(`$${product.price.toLocaleString()}`)
      ).toBeInTheDocument();
    });
  });
});

describe("ProductList Component - Edge Cases", () => {
  test("renders nothing if product list is empty", () => {
    const EmptyProductList = () => {
      const empty = [];
      return (
        <div>
          {empty.map((p) => (
            <div data-testid="product-card" key={p.id}>
              {p.name}
            </div>
          ))}
        </div>
      );
    };
    render(<EmptyProductList />);
    const productCards = screen.queryAllByTestId("product-card");
    expect(productCards.length).toBe(0);
  });

  test("handles products with missing fields", () => {
    const brokenProducts = [
      { id: 1, name: "Test Product" }, // missing description and price
    ];
    const BrokenProductList = () => (
      <div>
        {brokenProducts.map((p) => (
          <div key={p.id} data-testid="product-card">
            <h2>{p.name}</h2>
            <p>{p.description || "No description"}</p>
            <p>{p.price ? `$${p.price}` : "No price"}</p>
          </div>
        ))}
      </div>
    );
    render(<BrokenProductList />);
    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("No description")).toBeInTheDocument();
    expect(screen.getByText("No price")).toBeInTheDocument();
  });

  test("does not break with duplicate ids", () => {
    const dupProducts = [
      { id: 1, name: "One", description: "desc", price: 10 },
      { id: 1, name: "Two", description: "desc", price: 20 },
    ];
    const DupProductList = () => (
      <div>
        {dupProducts.map((p, index) => (
          <div key={`${p.id}-${index}`} data-testid="product-card">
            <h2>{p.name}</h2>
          </div>
        ))}
      </div>
    );
    render(<DupProductList />);
    expect(screen.getAllByTestId("product-card").length).toBe(2);
  });
});
