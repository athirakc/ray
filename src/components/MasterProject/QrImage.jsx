import React, { useState } from "react";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import { buttonColors, secondaryColorTheme } from "../../config";
import QRCode from "qrcode.react"; // Importing QRCode once
import DownloadIcon from "@mui/icons-material/Download";

const QrImage = ({ isOpen, imageUrl, handleCloseImagePopup }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };



  const downloadQRCode = () => {
    const qrCodeURL = document
      .getElementById("qrCodeEl")
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    let aEl = document.createElement("a");
    aEl.href = qrCodeURL;
    aEl.download = "QR_Code.png";
    document.body.appendChild(aEl);
    aEl.click();
    document.body.removeChild(aEl);
  };

  return (
    <Dialog open={isOpen} onClose={handleCloseImagePopup}>
      <DialogContent
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ position: "relative", width: "fit-content" }}
      >
        <div className="App">
          <QRCode id="qrCodeEl" size={500} value={imageUrl} />
    
        </div>
        {isHovered && (
          <IconButton
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              backgroundColor: `${secondaryColorTheme}`,
              color: `${buttonColors}`,
            }}
            onClick={downloadQRCode}
          >
            <DownloadIcon />
          </IconButton>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QrImage;
