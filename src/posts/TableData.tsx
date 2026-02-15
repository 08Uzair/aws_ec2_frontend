import axios from "axios";
import React, { useEffect, useState } from "react";

const TableData = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const tableData = await axios.get(
        "https://jsonplaceholder.typicode.com/todos",
      );

      setData(tableData?.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  console.log(data);

  return (
    <>
      <table className="w-full  ">
        <thead>
          <tr>
            <th>Sr NO</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            return (
              <tr>
                <td>{item?.id}</td>
                <td>{item?.title}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default TableData;
