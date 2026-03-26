import CompFullTable from "../shared/components/CompFullTable";
import PatchTable from "../shared/components/PatchTable";
import SetTable from "../shared/components/SetTable";
import { Grid } from "@mui/material";


export default function EditPage() {
  return (
    <>
      <Grid container spacing={3}>
        <Grid size={12} >
            <CompFullTable />
        </Grid>
        <Grid size={6} >
            <PatchTable />
        </Grid>
        <Grid size={6} >
            <SetTable />
        </Grid>
      </Grid>
    </>
  );
}
