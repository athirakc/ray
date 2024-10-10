import React, { useCallback, useEffect, useState } from "react";
import {
  Autocomplete,
  TextField,
  Typography,
  ListSubheader,
  Paper,
  useTheme,
} from "@mui/material";
import { debounce } from "lodash";
// import { tokens } from "../../../../theme";
// import { useCustomTheme } from "../../../../config/themeContext";
import { useRef } from "react";


const AutoCompleteTag_NoLabel = ({
  apiKey,
  formData,
  setFormData,
  autoId,
  formDataName,
  formDataiId,
  required,
  languageId,
  disabled,
  tagId,
  width = 150 // Default width, can be overridden by prop
}) => {

    console.log('formdata',formData);
    console.log('setform',setFormData);
  const [iTypeF2, setiTypeF2] = useState(1);
  const [searchkey, setsearchkey] = useState("");
  const [Menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(false);
   const [autoCompleteKey, setAutoCompleteKey] = useState(0);


//   const { currentTheme } = useCustomTheme();
  const theme = useTheme();
//   const colors = tokens(theme.palette.mode);

  const focusedRef = useRef(false); // Use ref to track focus state
  const highlightRef = useRef(false); // Separate ref to track component focus state
  

  // Effect to sync state with prop changes
  // useEffect(() => {
  //   setsearchkey(formData[formDataName] || "");
  // }, [formData[formDataName]]);

  const handleAutocompleteChange = (event, newValue) => {
    if(disabled){
      return;
    }
    const updatedFormData = {
      ...formData,
      [formDataName]: newValue ? newValue?.sContentsName : "",
      [formDataiId]: newValue ? newValue?.iContents : 0,
    };
    setFormData(updatedFormData);
    setiTypeF2(1);
  };

  const debouncedFetchOptions = 
  debounce(async (searchKey) => {
    if (!focusedRef.current) {
      return; // Fetch only if the input is focused
    }
      setLoading(true);
      try {
        const response = await apiKey();
        
        const results = JSON.parse(response?.ResultData);
        console.log('auto res',results);
        setMenu(results || []);
      } catch (error) {
        setMenu([]);
      }
      setLoading(false);
    }, 300)

  useEffect(() => {
    if (focusedRef.current) {
      
      debouncedFetchOptions(searchkey);
    }
  }, [searchkey, iTypeF2]);

  const handleFocus = () => {
    focusedRef.current = true; // Set focused state to true in ref
    debouncedFetchOptions(searchkey); // Call fetchOptions on focus
  };

  const handleBlur = () => {
    focusedRef.current = false; // Reset focus state when the component loses focus
    // Check for the existence in Menu or the existing formData value
    const existsInMenu = Menu.some((option) => option.sContentsName === searchkey);
    const existingFormValue = formData[formDataName] || "";

    if (!existsInMenu && searchkey !== existingFormValue) {
      setFormData({
        ...formData,
        [formDataName]: "",
        [formDataiId]: 0,
      });
      setsearchkey("");
      setAutoCompleteKey(prevKey => prevKey + 1);
    }
  };

  const handleInputChange = (event, newInputValue) => {
    setsearchkey(newInputValue);
  };

  const CustomListBox = React.forwardRef((props, ref) => {
    const { children, ...other } = props;

    const showCodeHeader = Menu.some(option => option?.Code);
    return (
      <ul style={{ paddingTop: 0 }} ref={ref} {...other}>
        <ListSubheader
          style={{
            backgroundColor:
              theme.palette.mode === "dark"
                ? colors.primary[400]
                :'GrayText',
            padding: "5px",
            color: theme.palette.mode === "dark"
              ? colors.primary[100]
              : 'GrayText',
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Typography style={{ marginRight: "auto" }}>Name</Typography>
            {showCodeHeader && (
              <Typography style={{ marginLeft: "auto" }}>Code</Typography>
            )}
          </div>
        </ListSubheader>
        {children}
      </ul>
    );
  });

  return (
    <Autocomplete
      key={`${autoId}_${autoCompleteKey}`}
      disabled={disabled}
      size="small"
      PaperComponent={({ children }) => (
        <Paper style={{ minWidth: "150px", maxWidth: "300px" }}>
          {children}
        </Paper>
      )}
      freeSolo
      id={autoId}
      options={Menu}
      getOptionLabel={(option) => option?.sContentsName || formData[formDataName] ||""}
      value={formData[formDataName]??""}
      onChange={handleAutocompleteChange}
      onFocus={handleFocus} // Set focus state and fetch options when focused
      onBlur={handleBlur}
      onHighlightChange={(event, option) => {
        if (option !== highlightRef.current) {
          highlightRef.current = option; // Update ref without re-rendering
        }
      }}
      filterOptions={(options, { inputValue }) => {
        return options.filter(
          (option) =>
            option?.sContentsName.toLowerCase().includes(inputValue.toLowerCase()) ||
            (option?.Code && option?.Code.toLowerCase().includes(inputValue.toLowerCase()))
        );
      }}
      onInputChange={handleInputChange}
      renderOption={(props, option) => (
        <li {...props}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Typography style={{ marginRight: "auto", fontSize: "12px", color: theme.palette.mode === "dark" ? colors.primary[100] : "inherit", }}>
              {option?.sContentsName}
            </Typography>
            {option?.iContents && (
              <Typography style={{ marginLeft: "auto", fontSize: "12px", color: theme.palette.mode === "dark" ? colors.primary[100] : "inherit", }}>
                {option?.iContents}
              </Typography>
            )}
          </div>
        </li>
      )}
      renderInput={(params) => (
        <TextField
          required={required}
          {...params}
          disabled={disabled}
          inputProps={{
            ...params.inputProps,
            autoComplete: "off",
            style: {
              borderColor: "#ddd",
              borderStyle: "solid",
              fontSize: "12px",
              height: "25px",
              padding: "0px 25px 0px 10px",
              margin: 0,
              color: theme.palette.mode === "dark" ? colors.primary[100] : "inherit",
            },
            onKeyDown: (event) => {
              if (event.key === "F2") {
                const updatedFormData = {
                  ...formData,
                  [formDataName]: "",
                  [formDataiId]:  0,
                };
                setFormData(updatedFormData);

                setsearchkey("");

                setiTypeF2((prevType) => (prevType === 1 ? 2 : 1));

                event.preventDefault();
              }
              if (event.key === "Tab" || event.key === "Enter") {
                // Select the currently highlighted option
                if (highlightRef.current) {
                  const newValue = highlightRef.current;

            
                  // Set the form data directly with the highlighted option
                  setFormData({
                    ...formData,
                    [formDataName]: newValue?.Name,
                    [formDataiId]: newValue?.Id,
                  });
            
                  // Update the value directly
                  setsearchkey(newValue?.Name || "");
                }
                setTimeout(() => {
                  event.target.blur(); // Move focus to the next field
                }, 0);
                event.preventDefault();
              }
            },
          }}
          // sx={{
          //   width: width,
          //   "& .MuiOutlinedInput-input": {
          //     padding: "4px 8px", // Adjust padding for compact fit
          //   },
          //   "& .MuiInputBase-input": {
          //     fontSize: "0.75rem",
          //   },
          //   "& .MuiOutlinedInput-root": {
          //     height: 35,
          //     "& fieldset": {
          //       borderColor: theme.palette.mode === "dark" ? colors.primary[400] : "#ddd",
          //     },
          //     "&:hover fieldset": {
          //       borderColor: theme.palette.mode === "dark"
          //         ? colors.primary[100]
          //         : "currentColor",
          //     },
          //     "&.Mui-focused fieldset": {
          //       borderColor: theme.palette.mode === "dark"
          //         ? colors.primary[100]
          //         : "currentColor",
          //     },
          //   },
          // }}
        />
      )}
      ListboxComponent={CustomListBox}
    />
  );
};

export default AutoCompleteTag_NoLabel;
