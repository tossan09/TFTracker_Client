import Filter1Icon from "@mui/icons-material/Filter1";
import Filter2Icon from "@mui/icons-material/Filter2";
import Filter3Icon from "@mui/icons-material/Filter3";
import Filter4Icon from "@mui/icons-material/Filter4";
import Filter5Icon from "@mui/icons-material/Filter5";
import Filter6Icon from "@mui/icons-material/Filter6";
import Filter7Icon from "@mui/icons-material/Filter7";
import Filter8Icon from "@mui/icons-material/Filter8";

export function PlacementIconRow({ value }) {
  switch (value) {
    case 1:
      return <Filter1Icon sx={{ color: "#CBB46C", verticalAlign: "middle" }} />;
    case 2:
      return <Filter2Icon sx={{ color: "#A9A9A9", verticalAlign: "middle" }} />;
    case 3:
      return <Filter3Icon sx={{ color: "#7D6443", verticalAlign: "middle" }} />;
    case 4:
      return <Filter4Icon sx={{ color: "#A9A9A9", verticalAlign: "middle" }} />;
    case 5:
      return <Filter5Icon sx={{ color: "#494D4F", verticalAlign: "middle" }} />;
    case 6:
      return <Filter6Icon sx={{ color: "#494D4F", verticalAlign: "middle" }} />;
    case 7:
      return <Filter7Icon sx={{ color: "#494D4F", verticalAlign: "middle" }} />;
    case 8:
      return <Filter8Icon sx={{ color: "#494D4F", verticalAlign: "middle" }} />;
    default:
      return null;
  }
}
