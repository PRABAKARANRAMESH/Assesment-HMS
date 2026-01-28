import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Slide, Typography } from "@mui/material"
import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { ReactComponent as TrashedBoxIcon } from "@/assets/icons/trashedbox.svg";

const Transition = React.forwardRef(function Transition(
  props: any,
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const TrashedDialog = ({trashed, onClose, Mes, title,onDelete,maxWidth}:any) => {
const handleDelete = () => {
    if (onDelete) onDelete(); 
    onClose();                 
  };

  return (
         <Dialog
              open={trashed}
              TransitionComponent={Transition}
              keepMounted
              onClose={onClose}
              maxWidth={maxWidth }
              fullWidth
            >
                <DialogTitle component={"div"} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center",borderBottom: "1px solid #ccc",paddingX:'10px !important',paddingY:'0px !important' }}>
                  <Typography  variant="h6" color="error">{title}</Typography>
        
                    <IconButton
                      aria-label="close"
                      onClick={onClose}
                      sx={{ ml: 2 }}
                    >
                      <CloseIcon />
                    </IconButton>

                </DialogTitle>
              <DialogContent sx={{overflow:'auto',scrollbarWidth:'none'}}>
                <Box sx={{display:'flex',flexDirection:'column',gap:1,alignItems:'center',p:2}}>
                    <TrashedBoxIcon/>
                    <Typography variant='h6'>Do you want to delete?</Typography>
                <Typography>Are you sure you want to delete this? {Mes}</Typography>
                </Box>
              </DialogContent>
            <DialogActions sx={{borderTop: "1px solid #ccc",paddingX:'10px !important',paddingY:'4px !important'}}>
                <Box display="flex" justifyContent="flex-end" gap={1}>
              <Button variant="outlined" color="error" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="contained"  color="error" onClick={handleDelete}>
                Delete
              </Button>
            </Box>
            </DialogActions>
            </Dialog>
  )
}

export default TrashedDialog