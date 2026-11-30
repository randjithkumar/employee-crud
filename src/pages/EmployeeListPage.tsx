import { useSearchParams } from "react-router-dom";

const [searchParams, setSearchParams] =
  useSearchParams();

const department =
  searchParams.get("department") ?? "";

function filterByDepartment(value: string) {

  setSearchParams({
    department: value
  });
}