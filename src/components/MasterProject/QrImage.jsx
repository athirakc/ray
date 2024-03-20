import React, { useState } from "react";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import { buttonColors, secondaryColorTheme } from "../../config";
import QRCode from "qrcode.react";
import DownloadIcon from "@mui/icons-material/Download";
import html2canvas from "html2canvas";

const QrImage = ({ isOpen, imageUrl, handleCloseImagePopup }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const downloadQRCode = () => {
    const qrCodeElement = document.getElementById("qr-code");
    if (!qrCodeElement) return;

    html2canvas(qrCodeElement, { scale: 3, logging: false }) // Adjust scale for better clarity
      .then((canvas) => {
        const url = canvas.toDataURL("image/png", 10.0);
        const link = document.createElement("a");
        link.href = url;
        link.download = "qr-code.png";
        link.click();
      })
      .catch((error) => {
        console.error("Error generating QR code image:", error);
      });
  };

  return (
    <Dialog open={isOpen} onClose={handleCloseImagePopup}>
      <DialogContent
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ position: "relative", width: "fit-content" }} // Ensure width is set to fit the QR code size
      >
        <QRCode id="qr-code" value={imageUrl} size={500} /> {/* Adjust size as needed */}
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
