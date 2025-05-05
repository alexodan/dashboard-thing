import { useEffect, useState } from "react";
import "./App.css";
import { processes as PROCESSES_MOCK } from "./constants";

type Process = (typeof PROCESSES_MOCK)[number];

type TableHeader = {
  [K in keyof Process]: {
    hidden: boolean;
  };
};

function fetchTopMock(): Promise<Process[]> {
  return new Promise((res) => {
    setTimeout(() => {
      res(PROCESSES_MOCK);
    }, 1000);
  });
}

function App() {
  // const [headersEnabledByDefault, setHeadersEnabledByDefault] = useState(...);
  const [processes, setProcesses] = useState<Process[]>([]);
  // { "uid": { hidden: false }, "..." }
  const [headers, setHeaders] = useState<TableHeader>({} as TableHeader);
  // const [configuration, setConfiguration] = useState(...);

  useEffect(() => {
    fetchTopMock().then((res) => {
      setProcesses(res);
      const headers = Object.keys(res[0]).reduce<TableHeader>((acc, key) => {
        return { ...acc, [key]: { hidden: false } };
      }, {} as TableHeader);
      setHeaders(headers);
    });
  }, []);

  const toggleHeader = (headerKey: keyof TableHeader) => {
    setHeaders((prev) => ({
      ...prev,
      [headerKey]: { ...prev[headerKey], hidden: !prev[headerKey].hidden },
    }));
  };

  const isLoading = processes.length === 0;

  if (isLoading) {
    return <div>Loading processes...</div>;
  }

  console.log(headers);

  return (
    <>
      <div>
        {Object.entries(headers).map(([key, val]) => {
          return (
            <fieldset key={key}>
              <label htmlFor={key}>{key}</label>
              <input
                type="checkbox"
                name="headers"
                id={key}
                checked={!val.hidden}
                onChange={() => toggleHeader(key as keyof TableHeader)}
              />
            </fieldset>
          );
        })}
      </div>
      <table>
        <thead>
          <tr>
            {Object.keys(processes[0]) // perf improve: render with headers
              .filter((key) => !headers[key as keyof TableHeader].hidden)
              .map((name) => (
                <th key={name}>{name}</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {processes.map((process) => {
            return (
              <tr key={process.pid}>
                {Object.entries(process)
                  .filter(([key]) => !headers[key as keyof TableHeader].hidden)
                  .map(([key, val]) => (
                    <td key={`${process.pid}-${key}`}>{val}</td>
                  ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default App;
