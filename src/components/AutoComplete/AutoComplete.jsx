import { Autocomplete, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { getProjectDescription } from "../../api/apiCall";
import Loader from "../Loader/Loader";

export default function AutoComplete({
  value,
  apiName,
  onChange,
  onChangeDes,
  onChangeId,
}) {
  const [suggestion, setSuggestion] = useState([]);
  const [select, setSelect] = useState({ sName: value });
  const [open, setOpen] = React.useState(false);
  const [id, setId] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      handleOpen();
      const response = await apiName();
      if (response?.Status === "Success") {
        const myObject = JSON.parse(response?.ResultData);
        setSuggestion(myObject);
      } else {
        setSuggestion([]);
      }
      setSelect({ sName: value });
      handleClose();
    };
    fetchData();
  }, [value]);

  useEffect(() => {
    const fetchData = async () => {
      handleOpen();
      if (select && select.iId) {
        const response = await getProjectDescription({ iProject: select?.iId });
        if (response.Status === "Success") {
          const myObject = JSON.parse(response.ResultData);
          onChangeDes(myObject[0]?.sDescription);
        }
      } else {
        // Clear description if select is empty
        onChangeDes("");
      }
      handleClose();
    };
    fetchData();
  }, [select]);

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <>
      <Autocomplete
        id={`size-small-filled-assetType`}
        size="small"
        value={select}
        onChange={(event, newValue) => {
          onChange(newValue?.sName), setSelect(newValue),
          onChangeId(newValue.iId);
        }}
        options={suggestion.map((data) => ({
          sName: data?.sName,
          sCode: data?.sCode,
          iId: data?.iId,
        }))}
        filterOptions={(options, { inputValue }) => {
          return options.filter((option) =>
            option.sName.toLowerCase().includes(inputValue.toLowerCase())
          );
        }}
        autoHighlight
        getOptionLabel={(option) =>
          option && option.sName ? option.sName : ""
        }
        renderOption={(props, option) => (
          <li {...props}>
            <div
              className=""
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <Typography
                style={{
                  marginRight: "auto",
                  fontSize: "12px",
                  fontWeight: "normal",
                }}
              >
                {option.sName}
              </Typography>
            </div>
          </li>
        )}
        renderInput={(params) => (
          <TextField
            required
            label="Project"
            {...params}
            inputProps={{
              ...params.inputProps,
              autoComplete: "new-password", // disable autocomplete and autofill
              style: {
                borderWidth: "1px",
                borderColor: "#ddd",
                borderRadius: "10px",
                fontSize: "15px",
                height: "20px",
                paddingLeft: "6px",
              },
            }}
          />
        )}
        style={{ width: `auto` }}
      />
      <Loader open={open} handleClose={handleClose} />
    </>
  );
}
