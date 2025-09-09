import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setMatrixA,
  setMatrixB,
  addMatrices,
  multiplyMatrices,
  clearResult,
} from "../redux/postSlice/postSlice";

const Martix = () => {
  const dispatch = useDispatch();
  const { A, B, result } = useSelector((state) => state.matrix);

  const handleChange = (matrix, row, col, value) => {
    const updated = [...matrix];
    updated[row] = [...updated[row]]; // deep copy row
    updated[row][col] = Number(value);

    if (matrix === A) {
      dispatch(setMatrixA(updated));
    } else {
      dispatch(setMatrixB(updated));
    }
  };

  return (
    <div className="martix_parent">
      <div className="container">
        <h1 className="heading">Matrix Table</h1>
        <div className="martix_child">
          {/* Matrix A */}
          <h2 className="heading">A</h2>
          <table className="table_parent">
            <tbody>
              {A.map((row, i) => (
                <tr key={i}>
                  {row.map((val, j) => (
                    <td className="table_data" key={j}>
                      <input
                        type="number"
                        className="input_area"
                        value={val}
                        onChange={(e) => handleChange(A, i, j, e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Matrix B */}
          <h2 className="heading">B</h2>
          <table className="table_parent">
            <tbody>
              {B.map((row, i) => (
                <tr key={i}>
                  {row.map((val, j) => (
                    <td className="table_data" key={j}>
                      <input
                        type="number"
                        className="input_area"
                        value={val}
                        onChange={(e) => handleChange(B, i, j, e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="btn_field">
          <button className="btn_child" onClick={() => dispatch(addMatrices())}>
            Add
          </button>
          <button className="btn_child" onClick={() => dispatch(multiplyMatrices())}>
            Multiply
          </button>
        </div>
        {/* Result */}
        {result.length > 0 && (
          <div className="result_field">
            <h2 className="heading">Result</h2>
            <table className="table_parent">
              <tbody>
                {result.map((row, i) => (
                  <tr key={i}>
                    {row.map((val, j) => (
                      <td className="table_data" key={j}>
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Martix;
