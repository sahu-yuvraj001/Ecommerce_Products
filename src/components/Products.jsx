import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Modal from "react-modal";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};
function Products() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [productdata, setProductData] = useState([]);
  const [modalIsOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchtext, setsearchtext] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [selectoption, setSelectOption] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !description || !category) {
      toast.warn("Please Fill All Fields");
    } else {
      setProductData([
        ...productdata,
        {
          title: title,
          price: price,
          description: description,
          category: category,
        },
      ]);
      toast.success("Product Created");
      setTitle("");
      setPrice("");
      setDescription("");
      setCategory("");
    }
  };
  const viewtableData = (index) => {
    setSelectedProduct(productdata[index]);
    setIsOpen(true);
  };

  const deleteTableData = (index) => {
    let newData = productdata.filter((_, i) => i !== index);
    setProductData(newData);
    toast.success("Data deleted!");
  };
  const updateTableData = (index) => {
    const updatedTitle = prompt("Enter New Title", productdata[index].title);
    const updatedPrice = prompt("Enter New Price", productdata[index].price);
    const updatedDescription = prompt(
      "Enter New description",
      productdata[index].description
    );
    const updatedCategory = prompt(
      "Enter New Category",
      productdata[index].category
    );
    let newData = productdata.map((item, i) =>
      i === index
        ? {
            ...item,
            title:
              updatedTitle == null || updatedTitle.trim() == ""
                ? item.title
                : updatedTitle,
            price:
              updatedPrice == null || updatedPrice.trim() == ""
                ? item.price
                : updatedPrice,
            description:
              updatedDescription == null || updatedDescription.trim() == ""
                ? item.description
                : updatedDescription,
            category:
              updatedCategory == null || updatedCategory.trim() == ""
                ? item.category
                : updatedCategory,
          }
        : item
    );

    setProductData(newData);
  };
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setsearchtext(value);
    if (value == "") {
      setFilteredData(productdata);
    } else {
      const newData = productdata.filter(
        (item) =>
          item.title.toLowerCase().includes(value) ||
          item.price.toLowerCase().includes(value) ||
          item.description.toLowerCase().includes(value) ||
          item.category.toLowerCase().includes(value)
      );
      setFilteredData(newData);
    }
  };
  useEffect(() => {
    setFilteredData(productdata);
  }, [productdata]);

  const handleDropdown = (e) => {
    const value = e.target.value;
    if (value == "") {
      setFilteredData(productdata);
    } else {
      const newData = productdata.filter(
        (item) => item.category.toLowerCase() == value.toLowerCase()
      );
      setFilteredData(newData);
    }
  };
  return (
    <>
      <div className="flex justify-center items-center ">
        <div className="productDivstyle">
          <form onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                placeholder="Enter Product Title"
                value={title}
                className="productinputStyle"
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Enter Product Price"
                value={price}
                className="productinputStyle"
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Enter Product Description"
                value={description}
                className="productinputStyle"
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Enter Product Category"
                value={category}
                className="productinputStyle"
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div>
              <button type="submit" className="productbuttonStyle">
                Submit
              </button>
            </div>
          </form>

          <ToastContainer
            position="top-right" // where toast appears
            autoClose={3000} // close after 3s
            hideProgressBar={false}
            newestOnTop={true}
            closeOnClick
            pauseOnHover
            draggable
          />
        </div>
      </div>
      <div className=" flex justify-center items-center border-2 border-gray-300 mb-10 bg-[#967259] ">
        <div className="w-[1400px] h-[350px] border-2 border-gray-400 mt-10 pl-5 mb-10 bg-[#c68642]">
          <div>
            <input
              type="text"
              placeholder="Search..."
              value={searchtext}
              onChange={(e) => handleSearch(e)}
              className="searchStyle"
            />
            <select className="selectStyle" onChange={(e) => handleDropdown(e)}>
              <option value="">All</option>
              <option value="electronic">Electronic</option>
              <option value="cloths">Cloths</option>
              <option value="food">Food</option>
            </select>
          </div>
          <table>
            {filteredData.length > 0 && (
              <thead>
                <tr>
                  <th className=" p-2">Title</th>
                  <th className=" p-2">Price</th>
                  <th className=" p-2">Description</th>
                  <th className=" p-2">Category</th>
                  <th className=" p-2 space-x-3">View</th>
                  <th className=" p-2 space-x-3">Delete</th>
                  <th className=" p-2 space-x-3">Update</th>
                </tr>
              </thead>
            )}
            <tbody>
              {filteredData.map((item, i) => (
                <>
                  <tr key={i}>
                    <td className="text-[20px] p-2 ml-4  font-bold">
                      {item.title}
                    </td>
                    <td className="text-[20px] p-2 ml-4 ">{item.price}</td>
                    <td className="text-[20px] p-2 ml-4 ">{item.description}</td>
                    <td className="text-[20px] p-2 ml-4 ">{item.category}</td>
                    <td>
                      <button
                        className="viewBtnstyle"
                        onClick={() => viewtableData(i)}
                      >
                        View
                      </button>
                    </td>
                    <td>
                      <button
                        className="deleteBtnstyle"
                        onClick={() => deleteTableData(i)}
                      >
                        Delete
                      </button>
                    </td>
                    <td>
                      <button
                        className="updateBtnstyle"
                        onClick={() => updateTableData(i)}
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                </>
              ))}
            </tbody>
          </table>
          {modalIsOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <div className="bg-white p-6 rounded-lg w-1/3">
                <h2 className="text-xl font-bold mb-2 text-center">
                  {selectedProduct.title}
                </h2>
                <p>
                  <strong>Price:</strong> {selectedProduct.price}
                </p>
                <p>
                  <strong>Description:</strong> {selectedProduct.description}
                </p>
                <p>
                  <strong>Category:</strong> {selectedProduct.category}
                </p>

                <button
                  className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
                  onClick={() => setIsOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Products;
