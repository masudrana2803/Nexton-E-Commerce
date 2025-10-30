import { Pagination } from "antd";
import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "../components/Common/ProductCard";

const AllProducts = () => {
  // State to store all products data
  const [allProducts, setAllProducts] = useState();

  // Number of products per page
  const [limit, setLimit] = useState(12);

  // How many products to skip (for pagination)
  const [skip, setSkip] = useState(0);

  console.log(allProducts);

  // This runs when pagination page or page size changes
  const onShowChange = (current, pageSize) => {
    setLimit(pageSize); // Update items per page

    // Calculate how many products to skip based on current page
    const skipmath = (current - 1) * pageSize;
    setSkip(skipmath);
  };

  // Fetch products whenever limit or skip changes
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top when page changes

    axios
      .get(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}&select=title,price,rating,stock,category,discountPercentage,thumbnail`
      )
      .then((res) => setAllProducts(res.data)) // Store response in state
      .catch((err) => console.log(err)); // Log error if API fails
  }, [limit, skip]);

  return (
    <>
      <div className="allproducts">
        <div className="container">
          {/* Product List Grid */}
          <div className="flex gap-2 flex-wrap mt-10">
            {allProducts?.products.map((item, key) => (
              <ProductCard
                key={key}
                title={item.title}
                category={item.category}
                image={item.thumbnail}
                price={item.price}
                rating={item.rating}
                stock={item.stock}
                discount={item.discountPercentage}
              />
            ))}
          </div>

          {/* Pagination Component */}
          <div className="my-10">
            <Pagination
              defaultCurrent={1} // Start at page 1
              total={allProducts?.total} // Total products count from API
              align={"end"} // Align pagination to the right
              onChange={onShowChange} // Handle page change
              pageSizeOptions={[12, 24, 40, 52, 100]} // Options for products per page
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AllProducts;
