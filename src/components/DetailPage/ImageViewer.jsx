import React from "react";
import { Dialog, DialogContent, IconButton, Typography } from "@mui/material";
import CancelIcon from '@mui/icons-material/Cancel';
import { buttonColors, secondaryColorTheme } from "../../config";

const ImageModal = ({ isOpen, imageUrl, handleCloseImagePopup }) => {
  const buttonStyle = {
    textTransform: "none",
    color: `${secondaryColorTheme}`,
    backgroundColor: `${buttonColors}`,
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };

  return (
    <Dialog open={isOpen} onClose={handleCloseImagePopup}>
      <DialogContent>
        {imageUrl ? (
          <>
            {/* Uncomment the IconButton section if you want to keep the close button */}
            {/* <IconButton
              edge="end"
              onClick={handleCloseImagePopup}
              aria-label="close"
              sx={{
                position: "absolute",
                top: 0,
                right: 0,
                marginRight: 2,
                ...buttonStyle,
              }}
            >
              <CancelIcon />
            </IconButton> */}
            <img src={imageUrl} alt="Not accessible" style={{ width: "100%" }} />
          </>
        ) : (
          <Typography variant="body1">Image not found or not accessible.</Typography>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ImageModal;
