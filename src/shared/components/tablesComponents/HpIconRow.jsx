import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import HeartBrokenIcon from "@mui/icons-material/HeartBroken";
import WhatshotIcon from "@mui/icons-material/Whatshot";

export function HpIconRow({ value }) {
  if (value === 100) {
    return (
      <LocalFireDepartmentIcon
        sx={{ color: "orange", verticalAlign: "middle" }}
      />
    );
  } else if (value > 77) {
    return <HeartBrokenIcon sx={{ color: "red", verticalAlign: "middle" }} />;
  } else {
    return (
      <WhatshotIcon sx={{ color: "lightblue", verticalAlign: "middle" }} />
    );
  }
}
