type CRMTableProps = {
  data: any[];
};

export default function CRMTable({ data }: CRMTableProps) {

  if (data.length === 0) return null;

  const headers = [
    "name",
    "email",
    "mobile_without_country_code",
    "company",
    "city",
    "state",
    "country",
    "crm_status",
  ];

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">

      <table className="min-w-full bg-white">

        <thead className="bg-green-600 text-white">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="px-5 py-3 text-left font-semibold border"
              >
                {header.replaceAll("_", " ").toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className="hover:bg-gray-100 transition"
            >
              {headers.map((header) => (
                <td
                  key={header}
                  className="px-5 py-3 border text-gray-700"
                >
                  {row[header] || "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}