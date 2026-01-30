export default function Products({ myProducts }) { 
  return (
    <table className="table">
      <tbody>

        {myProducts.map((item, index) => (
          <tr key={index}>
            <td>{item.name}</td>
            <td>{item.price}</td>
            <td>{item.quantity}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}