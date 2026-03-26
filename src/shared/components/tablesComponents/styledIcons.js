// table icons
import { styled } from "@mui/material/styles";
import SavingsIcon from "@mui/icons-material/Savings";
import FavoriteIcon from "@mui/icons-material/Favorite";
import DoubleArrowIcon from "@mui/icons-material/DoubleArrow";
import CheckIcon from "@mui/icons-material/Check";
import ClearIcon from "@mui/icons-material/Clear";
import ClearAllTwoToneIcon from "@mui/icons-material/ClearAllTwoTone";
import ShortTextIcon from "@mui/icons-material/ShortText";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import BarChartIcon from "@mui/icons-material/BarChart";
import SaveIcon from "@mui/icons-material/Save";
//comp table
import BookmarkIcon from "@mui/icons-material/Bookmark";
//sidebar icons
import DataUsageIcon from "@mui/icons-material/DataUsage";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import LastPageIcon from "@mui/icons-material/LastPage";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import TocIcon from "@mui/icons-material/Toc";
import CodeIcon from "@mui/icons-material/Code";

export const XpIconHead = styled(DoubleArrowIcon)(() => ({
  verticalAlign: "middle",
}));

export const XpIconRow = styled(DoubleArrowIcon)(() => ({
  color: "cyan",
  verticalAlign: "middle",
}));

export const GoldIconHead = styled(SavingsIcon)(() => ({
  verticalAlign: "middle",
}));

export const GoldIconRow = styled(SavingsIcon)(() => ({
  color: "#fbc02d",
  verticalAlign: "middle",
}));

export const HpIconHead = styled(FavoriteIcon)(() => ({
  verticalAlign: "middle",
}));

export const PlacementIcon = styled(BarChartIcon)(() => ({
  verticalAlign: "middle",
}));

export const CompIcon = styled(ClearAllTwoToneIcon)(() => ({
  verticalAlign: "middle",
}));
export const CommentIcon = styled(ShortTextIcon)(() => ({
  verticalAlign: "middle",
}));

// edit
export const BoolTrueIcon = CheckIcon;
export const BoolFalseIcon = ClearIcon;
export const RemoveMatchIcon = RemoveIcon;
export const SaveItemIcon = SaveIcon;
// sidebar icons
export const HomeIcon = DataUsageIcon;
export const MatchIcon = FirstPageIcon;
export const FullMatchIcon = LastPageIcon;
export const CompsIcon = ClearAllTwoToneIcon;
export const PatchSetIcon = TocIcon;
export const TournamentIcon = EmojiEventsIcon;
export const OpenSidebarIcon = CodeIcon;

// tableComp Icons
export const AddTraitIcon = AddIcon;
