import { useReactTable, getCoreRowModel } from '@tanstack/react-table'

function TablaS() {
    const data = [
        { nombre: "Jairo", edad: 20 },
        { nombre: "Ana", edad: 22 },
        { nombre: "Ferman", edad: 22 },
        { nombre: "Sosi", edad: 19 },
    ]

    const columns = [
        {
        header: "NombreList",
        accessorKey: "nombre",
        },
        {
        header: "EdadList",
        accessorKey: "edad",
        },
    ]

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <table>
            <thead>
                {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                    <th key={header.id}>
                        {header.column.columnDef.header}
                    </th>
                    ))}
                </tr>
                ))}
            </thead>
            <tbody>
                {table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                    {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>
                        {cell.getValue()}
                    </td>
                    ))}
                </tr>
                ))}
            </tbody>
        </table>
    )
}

function Tabla({ data }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>DNI</th>
          <th>Password</th>
        </tr>
      </thead>
      <tbody>
        {data.map((usuario, index) => (
          <tr key={index}>
            <td>{usuario.nombreSchema}</td>
            <td>{usuario.dniSchema}</td>
            <td>{usuario.passwordSchema}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


export default Tabla