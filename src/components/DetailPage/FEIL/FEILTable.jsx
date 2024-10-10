import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import { Accordion, AccordionDetails, AccordionSummary, IconButton, Tooltip } from "@mui/material";
import Swal from "sweetalert2";
import { secondaryColorTheme } from "../../../config";
import { MDBCardHeader, MDBInput } from "mdb-react-ui-kit";
import { useEffect } from "react";
import AdvanceSearchInput from "../../../Inputs/AdvanceSearchInput";
import InputTag_noLabel from "../../../Inputs/InputTag_noLabel";
import AutoCompleteTag_NoLabel from "../../AutoComplete/AutoCompleteTag_NoLabel";
import { GetContents } from "../../../api/apiCall";
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleIcon from '@mui/icons-material/AddCircle';

const radioButtonStyle = {
    "& .MuiSvgIcon-root": {
        fontSize: 16,
    },
    "& .MuiFormControlLabel-label": {
        fontSize: 14, // Adjust the label font size as needed
    },
};

function EnhancedTableHead(props) {
    const { rows, setDisplay, display } = props;

    return (
        <TableHead
            style={{
                background: `${secondaryColorTheme}`,
                position: "sticky",
                top: 0,
                zIndex: 1,
            }}
        >
            <TableRow>
                {rows.map((header, index) => {
                    if (
                        header !== "iTransId" &&
                        header !== "iTransDtId" &&
                        header !== "iItems" &&
                        header !== "TypeName" &&
                        header !== "iContents" &&
                        header !== "iId" &&
                        header !== "sImage" &&
                        header !== "sPath" &&
                        header !== "iSiNo" &&
                        header !== "ImagePath" &&
                        header !== "iDiscussed"
                    ) {
                        // Exclude "iId", "iAssetType", and "sAltName" from the header
                        return (
                            <TableCell
                                onClick={() => setDisplay(!display)}
                                sx={{
                                    border: "1px solid #ddd",
                                    whiteSpace: "nowrap",
                                    color: "white",
                                    cursor: "pointer",
                                }}
                                key={index + header}
                                align={
                                    header === "Hoses" || header === "PressureGauge" || header === "SafetyPin" || 'Action'
                                        ? "center"
                                        : "left"
                                }
                                padding="normal"
                                scope="row"
                            >
                                {header === 'iCylinderVolume' ? header.slice(1) : header}
                            </TableCell>
                        );
                    }
                })}
            </TableRow>
        </TableHead>
    );
}

EnhancedTableHead.propTypes = {
    onRequestSort: PropTypes.func.isRequired,
    rowCount: PropTypes.number.isRequired,
};

const currentDate = new Date();
const year = currentDate.getFullYear();
const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
const day = String(currentDate.getDate()).padStart(2, "0");
const formattedDate = `${year}-${month}-${day}`;

export default function FEILTable({ data, handleChildData, name, info, setInfo }) {
    const [dense, setDense] = React.useState(true);
    const [tableData, setTableData] = React.useState([]);
    const [display, setDisplay] = React.useState(false);
    const [datas, setDatas] = React.useState('');
    const [rows, setRows] = React.useState([{
        SlNo: '',
        InspectionDate: "",
        DueDate: "",
        ETagNo: "",
        iCylinderVolume: 0,
        Contents: "",
        PressureGauge: 0,
        Hoses: 0,
        SafetyPin: 0,
        Remarks: "",
        iContents: 0,
        iTransDtId: 0,
        iTransId: 0,
        Action: ''
    }]);

    const formatDate = (inputDate) => {
        if (!inputDate) return ""; // handle empty date

        const parts = inputDate.split("-");
        if (parts.length === 3) {
            const [day, month, year] = parts;
            return `${year}-${month}-${day}`;
        } else {
            // handle invalid date format
            console.error(`Invalid date format: ${inputDate}`);
            return "";
        }
    };

    useEffect(() => {
        if (data && data.length > 0) {
            setRows(data?.map((item, index) => ({
                SlNo:'',
                InspectionDate: formatDate(item.iInspectionDate) || '',
                DueDate: formatDate(item.iDueDate) || '',
                ETagNo: item.sETagNo || '',
                iCylinderVolume: item.iCylinderVolume || '',
                Contents: item.Contents || '',
                PressureGauge: item.iPressureGauge || '',
                Hoses: item.Hoses || '',
                SafetyPin: item.Safety || '',
                Remarks: item.Remarks || '',
                iContents: item.iContents || '',
                iTransDtId: item.iTransDtId || '',
                iTransId: item.iTransId || '',
                Action:''
            })));
        }
        else {


            setRows([{
                SlNo: 1,
                InspectionDate: formattedDate,
                DueDate: formattedDate,
                ETagNo: "",
                iCylinderVolume: "",
                Contents: "",
                PressureGauge: 0,
                Hoses: 0,
                SafetyPin: 0,
                Remarks: "",
                iContents: 0,
                iTransDtId: 0,
                iTransId: 0,
                Action: ''
            }])
        }
    }, [data])

    React.useEffect(() => {
        handleChildData(rows, 1);
    }, [rows]);


    React.useEffect(() => {
        if (info) {
            setRows([{
                SlNo: 1,
                InspectionDate: formattedDate,
                DueDate: formattedDate,
                ETagNo: "",
                iCylinderVolume: "",
                Contents: "",
                PressureGauge: 0,
                Hoses: 0,
                SafetyPin: 0,
                Remarks: "",
                iContents: 0,
                iTransDtId: 0,
                iTransId: 0,
                Action: ''
            }])
            setInfo(false)
        }
    }, [info]);



    // const fetchData = async () => {
    //     if (row) {
    //         setTableData(row);
    //     }
    //     else {
    //         setTableData([]);
    //     }
    // };

    // React.useEffect(() => {
    //     fetchData();
    // }, [data]);

    const handleChange = (row, type, column) => {
        let update = [...rows];
        update[row][column] = type;
        setRows([...update]);
    };



    const handleDatachange = (rowIndex, column, value) => {

        setRows(prevRows => {
            const updatedRows = [...prevRows];

            // If updating the 'Contents' column
            if (column === 'Contents' && value !== '') {
                // Here you can set both Contents and iContents values
                updatedRows[rowIndex] = {
                    ...updatedRows[rowIndex],
                    Contents: value.Contents, // Update Contents with the new value
                    iContents: value.iContents // Make sure to set iContents if this is defined correctly in your value
                };
            } else {
                // For other columns
                updatedRows[rowIndex] = {
                    ...updatedRows[rowIndex],
                    [column]: value // Update the specific column with the new value
                };
            }

            return updatedRows; // Return the updated rows
        });
    };

    // const handleDatachange = (rowIndex, column,value) => {
    //     console.log('Updating row:', rowIndex, 'column:', column, 'value:', value);
    //     setRows(prevRows => {
    //         const updatedRows = [...prevRows];
    //         updatedRows[rowIndex] = { ...updatedRows[rowIndex], [column]: value };
    //         return updatedRows;
    //     });
    // };
    // const handleDatachange = (rowIndex, column, value) => {
    //     console.log('Updating row:', rowIndex, 'column:', column, 'value:', value);
    //     const updatedRows = [...rows];
    //     updatedRows[rowIndex].ETagNo = value;
    //     setRows(updatedRows);
    // };



    const handleRemarks = async (index) => {
        Swal.fire({
            title: "Enter Remarks",
            input: "text",
            inputAttributes: {
                autocapitalize: "off",
                maxlength: 200,
            },
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            showCancelButton: true,
            confirmButtonText: `Add`,
            showLoaderOnConfirm: true,
            preConfirm: async (login) => {
                let update = [...rows];
                update[index].Remarks = login;
                setRows([...update]);

                Swal.fire({
                    title: `Added`,
                    text: `Observation Added.`,
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
            },
        });
    };

    //add row below
    const handleAddRow = (index) => {
        // if (!formData.languageId) {
        //   showAlert('info', "Please choose a language before adding rows.");
        //   return; // Prevent row addition if languageId is not set
        // }
        // if(rows.length>=summaryLayoutMaximumFields){
        //   showAlert('info', "Maximum Limit Reached");
        //   return; 
        // }

        setRows(prevRows => {
            // Create a new row with default values
            const newRow = {
                SlNo: '',
                InspectionDate: formattedDate,
                DueDate: formattedDate,
                ETagNo: "",
                iCylinderVolume: "",
                Contents: "",
                PressureGauge: 0,
                Hoses: 0,
                SafetyPin: 0,
                Remarks: "",
                iContents: 0,
                iTransDtId: 0,
                iTransId: 0,
                Action: ''
            };

            //   Insert the new row at the desired index
            const updatedRows = [
                ...prevRows,
                newRow,

            ];

            // Update the order of all rows to be sequential
            return updatedRows.map((row, i) => ({
                ...row,
                // order: i + 1
            }));
        });
    };

    const handleDeleteRow = (index) => {
        setRows((prevRows) => {
            // Check if there is only one row left
            //   if (prevRows.length === 1) {
            //     // If there's only one row, don't delete it and return the current state
            //     showAlert('info', "Cannot delete the last remaining row.");
            //     return prevRows;
            //   }

            // Proceed with deletion if more than one row
            const updatedRows = prevRows.filter((_, i) => i !== index);

            // Update the order based on the new index
            return updatedRows.map((row, i) => ({
                ...row,
                // order: i + 1,
            }));
        });
    };


    const handleActionTaken = async (index) => {
        Swal.fire({
            title: "Enter Action to be Taken",
            input: "text",
            inputAttributes: {
                autocapitalize: "off",
                maxlength: 200,
            },
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            showCancelButton: true,
            confirmButtonText: `Add`,
            showLoaderOnConfirm: true,
            preConfirm: async (login) => {
                let update = [...tableData];
                update[index].sAction_Taken = login;
                setTableData([...update]);

                Swal.fire({
                    title: `Added`,
                    text: `Action to be Taken Added.`,
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                });
            },
        });
    };

    return (
        <>
            <>
                <Box
                    sx={{
                        width: "auto",
                        marginTop: 3,
                        zIndex: 1,
                        backgroundColor: "#ffff",
                        borderRadius: 2,
                        boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
                    }}
                >
                    {/* {tableData && tableData.length > 0 ? ( */}
                    <Accordion defaultExpanded>
                        <AccordionSummary
                            sx={{ paddingBottom: 0, margin: 0 }}
                            expandIcon={<ExpandMoreIcon />}
                        >
                            <MDBCardHeader
                                style={{
                                    display: "flex",
                                    justifyContent: "flex-start",
                                    paddingBottom: 0,
                                }}
                            >
                                <Typography
                                    variant="h6"
                                    component="h6"
                                    style={{ fontSize: "16px" }}
                                >
                                    {name}
                                </Typography>
                            </MDBCardHeader>
                        </AccordionSummary>
                        <AccordionDetails style={{ padding: 0, margin: 0 }}>
                            <Paper
                                sx={{
                                    width: "100%",
                                }}
                            >
                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
                                    <Tooltip title="Add">
                                        <IconButton onClick={handleAddRow}>
                                            <AddCircleIcon sx={{ color: `${secondaryColorTheme}` }} />
                                        </IconButton>
                                    </Tooltip>
                                </Box>
                                <TableContainer
                                    style={{
                                        display: "block",
                                        maxHeight: "calc(100vh - 400px)",
                                        overflowY: "auto",
                                        scrollbarWidth: "thin",
                                        scrollbarColor: "#888 #f5f5f5",
                                        scrollbarTrackColor: "#f5f5f5",
                                    }}
                                >
                                    <Table
                                        sx={{ minWidth: 750 }}
                                        aria-labelledby="tableTitle"
                                        size={dense ? "small" : "medium"}
                                    >
                                        <EnhancedTableHead
                                            rowCount={rows.length}
                                            rows={Object.keys(rows[0])}
                                            setDisplay={setDisplay}
                                            display={display}
                                        />

                                        <TableBody>
                                            {rows.map((row, index1) => {
                                                const labelId = `enhanced-table-checkbox-${row.iTransDtId}`;

                                                return (
                                                    <TableRow
                                                        key={row.iTransDtId}
                                                        // hover
                                                        className={`table-row `}
                                                        role="checkbox"
                                                        // tabIndex={-1}
                                                        sx={{ height: "30px" }} // Adjust the height as needed
                                                    >
                                                        {Object.keys(rows[0]).map(
                                                            (column, index) => {
                                                                if (
                                                                    column !== "iTransId" &&
                                                                    column !== "iTransDtId" &&
                                                                    column !== "iItems" &&
                                                                    column !== "TypeName" &&
                                                                    column !== "iContents" &&
                                                                    column !== "iId" &&
                                                                    column !== "sImage" &&
                                                                    column !== "sPath" &&
                                                                    column !== "iSiNo" &&
                                                                    column !== "ImagePath" &&
                                                                    column !== "iDiscussed"
                                                                ) {
                                                                    return (
                                                                        <>
                                                                            {column === "Hoses" ? (
                                                                                <TableCell
                                                                                    sx={{
                                                                                        padding: 0,
                                                                                        border: " 1px solid #ddd",
                                                                                        whiteSpace: "nowrap",
                                                                                        overflow: "hidden",
                                                                                        textOverflow: "ellipsis",
                                                                                        width: 200,
                                                                                        minWidth: 200,
                                                                                    }}
                                                                                    key={row[column]}
                                                                                    component="th"
                                                                                    id={labelId}
                                                                                    scope="row"
                                                                                    align="center"
                                                                                >
                                                                                    <FormControl>
                                                                                        <RadioGroup
                                                                                            row
                                                                                            aria-labelledby="demo-row-radio-buttons-group-label"
                                                                                            name="row-radio-buttons-group"
                                                                                        >
                                                                                            <FormControlLabel
                                                                                                value="ok"
                                                                                                control={<Radio />}
                                                                                                label="Ok"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 1}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 1, column)
                                                                                                }
                                                                                            />
                                                                                            <FormControlLabel
                                                                                                value="N/A"
                                                                                                control={<Radio />}
                                                                                                label="N/A"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 2}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 2, column)
                                                                                                }
                                                                                            />
                                                                                            <FormControlLabel
                                                                                                value="D"
                                                                                                control={<Radio />}
                                                                                                label="D"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 3}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 3, column)
                                                                                                }
                                                                                            />
                                                                                        </RadioGroup>
                                                                                    </FormControl>
                                                                                </TableCell>
                                                                            ) : column === "PressureGauge" ? (
                                                                                <TableCell
                                                                                    sx={{
                                                                                        padding: 0,
                                                                                        border: " 1px solid #ddd",
                                                                                        whiteSpace: "nowrap",
                                                                                        overflow: "hidden",
                                                                                        textOverflow: "ellipsis",
                                                                                        width: 200,
                                                                                        minWidth: 200,
                                                                                    }}
                                                                                    key={row[column]}
                                                                                    component="th"
                                                                                    id={labelId}
                                                                                    scope="row"
                                                                                    align="center"
                                                                                >
                                                                                    <FormControl>
                                                                                        <RadioGroup
                                                                                            row
                                                                                            aria-labelledby="demo-row-radio-buttons-group-label"
                                                                                            name="row-radio-buttons-group"
                                                                                        >
                                                                                            <FormControlLabel
                                                                                                value="ok"
                                                                                                control={<Radio />}
                                                                                                label="Ok"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 1}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 1, column)
                                                                                                }
                                                                                            />
                                                                                            <FormControlLabel
                                                                                                value="N/A"
                                                                                                control={<Radio />}
                                                                                                label="N/A"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 2}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 2, column)
                                                                                                }
                                                                                            />
                                                                                            <FormControlLabel
                                                                                                value="D"
                                                                                                control={<Radio />}
                                                                                                label="D"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 3}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 3, column)
                                                                                                }
                                                                                            />
                                                                                        </RadioGroup>
                                                                                    </FormControl>
                                                                                </TableCell>
                                                                            ) : column === "SafetyPin" ? (
                                                                                <TableCell
                                                                                    sx={{
                                                                                        padding: 0,
                                                                                        border: " 1px solid #ddd",
                                                                                        whiteSpace: "nowrap",
                                                                                        overflow: "hidden",
                                                                                        textOverflow: "ellipsis",
                                                                                        width: 200,
                                                                                        minWidth: 200,
                                                                                    }}
                                                                                    key={row[column]}
                                                                                    component="th"
                                                                                    id={labelId}
                                                                                    scope="row"
                                                                                    align="center"
                                                                                >
                                                                                    <FormControl>
                                                                                        <RadioGroup
                                                                                            row
                                                                                            aria-labelledby="demo-row-radio-buttons-group-label"
                                                                                            name="row-radio-buttons-group"
                                                                                        >
                                                                                            <FormControlLabel
                                                                                                value="ok"
                                                                                                control={<Radio />}
                                                                                                label="Ok"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 1}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 1, column)
                                                                                                }
                                                                                            />
                                                                                            <FormControlLabel
                                                                                                value="N/A"
                                                                                                control={<Radio />}
                                                                                                label="N/A"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 2}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 2, column)
                                                                                                }
                                                                                            />
                                                                                            <FormControlLabel
                                                                                                value="D"
                                                                                                control={<Radio />}
                                                                                                label="D"
                                                                                                sx={radioButtonStyle}
                                                                                                checked={row[column] === 3}
                                                                                                onChange={() =>
                                                                                                    handleChange(index1, 3, column)
                                                                                                }
                                                                                            />
                                                                                        </RadioGroup>
                                                                                    </FormControl>
                                                                                </TableCell>
                                                                            ) : column === "Remarks" ? (

                                                                                <>
                                                                                    {display ? (
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                border: "1px solid #ddd",
                                                                                                whiteSpace: "nowrap",
                                                                                            }}
                                                                                            key={row[column]}
                                                                                            onClick={() =>
                                                                                                handleRemarks(index1)
                                                                                            }
                                                                                            component="th"
                                                                                            id={labelId}
                                                                                            scope="row"
                                                                                            padding="normal"
                                                                                            align="center"
                                                                                        >
                                                                                            {row[column]}
                                                                                        </TableCell>
                                                                                    ) : (
                                                                                        <TableCell
                                                                                            sx={{
                                                                                                border: "1px solid #ddd",
                                                                                                whiteSpace: "nowrap",
                                                                                                overflow: "hidden",
                                                                                                textOverflow: "ellipsis",
                                                                                                width: 150,
                                                                                                maxWidth: 150,
                                                                                            }}
                                                                                            key={row[column]}
                                                                                            onClick={() =>
                                                                                                handleRemarks(index1)
                                                                                            }
                                                                                            component="th"
                                                                                            id={labelId}
                                                                                            scope="row"
                                                                                            padding="normal"
                                                                                            align="center"
                                                                                        >
                                                                                            {row[column]}
                                                                                        </TableCell>
                                                                                    )}
                                                                                </>
                                                                            ) : column === "InspectionDate" ? (
                                                                                <>

                                                                                    <TableCell
                                                                                        sx={{
                                                                                            border: "1px solid #ddd",
                                                                                            whiteSpace: "nowrap",
                                                                                            padding: 0,
                                                                                            width: 150
                                                                                        }}
                                                                                        key={row[column]}

                                                                                        component="th"
                                                                                        id={labelId}
                                                                                        scope="row"
                                                                                        padding="normal"
                                                                                        align="center"
                                                                                    >
                                                                                        <MDBInput
                                                                                            required
                                                                                            id={`form3Example`}
                                                                                            type="date"
                                                                                            size="small"
                                                                                            autoComplete="off"
                                                                                            style={{
                                                                                                width: "100%",
                                                                                                border: "none", // Removes the border
                                                                                                height: 35

                                                                                            }}
                                                                                            // label="Date *"
                                                                                            value={row[column]}
                                                                                            onChange={(e) => handleDatachange(index1, column, e.target.value, e)}
                                                                                            labelStyle={{
                                                                                                fontSize: "15px",
                                                                                            }}
                                                                                            onKeyDown={(e) => e.preventDefault()}
                                                                                            onClick={(e) => e.target.showPicker?.()} // This line is for modern browsers
                                                                                            onFocus={(e) => e.target.showPicker?.()}
                                                                                        />
                                                                                    </TableCell>

                                                                                </>
                                                                            ) : column === "DueDate" ? (
                                                                                <>

                                                                                    <TableCell
                                                                                        sx={{
                                                                                            border: "1px solid #ddd",
                                                                                            whiteSpace: "nowrap",
                                                                                            padding: 0,
                                                                                            width: 150
                                                                                        }}
                                                                                        key={row[column]}

                                                                                        component="th"
                                                                                        id={labelId}
                                                                                        scope="row"
                                                                                        padding="normal"
                                                                                        align="center"
                                                                                    >
                                                                                        <MDBInput
                                                                                            required
                                                                                            id={`form3Example`}
                                                                                            type="date"
                                                                                            size="small"
                                                                                            autoComplete="off"
                                                                                            style={{
                                                                                                width: "100%",
                                                                                                border: "none", // Removes the border
                                                                                                height: 35

                                                                                            }}
                                                                                            // label="Date *"
                                                                                            value={row[column]}
                                                                                            onChange={(e) => handleDatachange(index1, column, e.target.value)}
                                                                                            labelStyle={{
                                                                                                fontSize: "15px",
                                                                                            }}
                                                                                            onKeyDown={(e) => e.preventDefault()}
                                                                                            onClick={(e) => e.target.showPicker?.()} // This line is for modern browsers
                                                                                            onFocus={(e) => e.target.showPicker?.()}
                                                                                        />
                                                                                    </TableCell>

                                                                                </>
                                                                            ) : column === "ETagNo" ? (
                                                                                <>

                                                                                    <TableCell
                                                                                        sx={{
                                                                                            border: "1px solid #ddd",
                                                                                            whiteSpace: "nowrap",
                                                                                            overflow: "hidden",
                                                                                            textOverflow: "ellipsis",
                                                                                            width: 150,
                                                                                            maxWidth: 150,
                                                                                            padding: 0
                                                                                        }}
                                                                                        key={row[column]}

                                                                                        component="th"
                                                                                        id={labelId}

                                                                                        padding="normal"
                                                                                        align="center"
                                                                                    >


                                                                                        <InputTag_noLabel
                                                                                            value={row.ETagNo}
                                                                                            name="ETagNo"
                                                                                            setValue={(data) => handleDatachange(index1, "ETagNo", data.value)}
                                                                                            maxLength={50}
                                                                                            required={true}
                                                                                        // languageName={formData?.language_Name}
                                                                                        />

                                                                                    </TableCell>

                                                                                </>
                                                                            ) : column === "iCylinderVolume" ? (
                                                                                <>

                                                                                    <TableCell
                                                                                        sx={{
                                                                                            border: "1px solid #ddd",
                                                                                            whiteSpace: "nowrap",
                                                                                            overflow: "hidden",
                                                                                            textOverflow: "ellipsis",
                                                                                            width: 150,
                                                                                            maxWidth: 150,
                                                                                            padding: 0
                                                                                        }}
                                                                                        key={row[column]}

                                                                                        component="th"
                                                                                        id={labelId}

                                                                                        padding="normal"
                                                                                        align="center"
                                                                                    >


                                                                                        <InputTag_noLabel
                                                                                            value={row.iCylinderVolume}
                                                                                            name="iCylinderVolume"
                                                                                            setValue={(data) => handleDatachange(index1, "iCylinderVolume", data.value)}
                                                                                            maxLength={50}
                                                                                            required={true}
                                                                                            type={'number'}
                                                                                        // languageName={formData?.language_Name}
                                                                                        />

                                                                                    </TableCell>

                                                                                </>
                                                                            ) : column === "Contents" ? (
                                                                                <>

                                                                                    <TableCell
                                                                                        sx={{
                                                                                            border: "1px solid #ddd",
                                                                                            whiteSpace: "nowrap",
                                                                                            overflow: "hidden",
                                                                                            textOverflow: "ellipsis",
                                                                                            width: 150,
                                                                                            maxWidth: 150,
                                                                                            padding: 0
                                                                                        }}
                                                                                        key={row[column]}

                                                                                        component="th"
                                                                                        id={labelId}

                                                                                        padding="normal"
                                                                                        align="center"
                                                                                    >


                                                                                        <AutoCompleteTag_NoLabel
                                                                                            // required={true}
                                                                                            formData={row}
                                                                                            setFormData={(data) => handleDatachange(index1, "Contents", data)}
                                                                                            autoId={`Contents_${index}`}
                                                                                            apiKey={GetContents}
                                                                                            formDataName={"Contents"}
                                                                                            formDataiId={"iContents"}
                                                                                        // languageId={formData?.languageId ?? ""}
                                                                                        // tagId={tagId}
                                                                                        />

                                                                                    </TableCell>

                                                                                </>
                                                                            ) : column === "SlNo" ? (
                                                                                <TableCell
                                                                                    sx={{
                                                                                        border: "1px solid #ddd",
                                                                                        whiteSpace: "nowrap",
                                                                                    }}
                                                                                    key={row[column]}
                                                                                    component="th"
                                                                                    id={labelId}
                                                                                    scope="row"
                                                                                    padding="normal"

                                                                                >
                                                                                    {index1 + 1}
                                                                                </TableCell>
                                                                            ) : column === "Action" ? (
                                                                                <TableCell
                                                                                    sx={{
                                                                                        border: "1px solid #ddd",
                                                                                        whiteSpace: "nowrap",
                                                                                    }}
                                                                                    key={row[column]}
                                                                                    component="th"
                                                                                    id={labelId}
                                                                                    scope="row"
                                                                                    padding="normal"

                                                                                >
                                                                                    {rows.length > 1 && (
                                                                                        <IconButton sx={{ padding: 0 }} onClick={() => handleDeleteRow(index1)}>
                                                                                            <DeleteIcon sx={{ color: `${secondaryColorTheme}` }} />
                                                                                        </IconButton>
                                                                                    )}
                                                                                </TableCell>
                                                                            ) : null}
                                                                        </>
                                                                    );
                                                                }
                                                            }
                                                        )}
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Paper>
                        </AccordionDetails>
                    </Accordion>
                    {/* ) : null} */}
                </Box>
            </>
        </>
    );
}
