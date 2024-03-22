import React, { useEffect, useState } from "react";
import {
  Checkbox,
  FormControlLabel,
  IconButton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import "./searchBox.css";

const Root = styled("div")`
  color: rgba(0, 0, 0, 0.85);
  font-size: 14px;
`;

const InputWrapper = styled("div")``;

const Item = styled("div")`
  display: flex;
  align-items: center;
  margin-bottom: 8px;

  & svg {
    font-size: 20px;
    cursor: pointer;
  }
`;

const SearchBox = React.memo(({ initialItems, selected, params, handleChild }) => {
  const [selectAll, setSelectAll] = useState(false);
  const [items, setItems] = useState(
    initialItems.reduce((acc, item) => ({ ...acc, [item.iId]: false }), {})
  );
  const [displayLimit, setDisplayLimit] = useState(50);

  const filteredItems = initialItems.filter((item) => item.title.toLowerCase());

  useEffect(() => {
    // Initialize items based on initialCheckedIds
    const newItems = initialItems.reduce((acc, item) => ({
      ...acc,
      [item.iId]: selected.includes(item.iId), // Check if the iId is in initialCheckedIds
    }), {});
    setItems(newItems);
  }, [initialItems, selected]);

  //give filtereditems instead of initialitem if select all needed to check all filtereditems only
  const handleSelectAll = () => {
    if (selectAll) {
      setItems((prevItems) => {
        const updatedItems = { ...prevItems };
        for (const item of initialItems) {
          updatedItems[item.iId] = false;
        }
        return updatedItems;
      });
    } else {
      setItems((prevItems) => {
        const updatedItems = { ...prevItems };
        for (const item of initialItems) {
          updatedItems[item.iId] = true;
        }
        return updatedItems;
      });
    }
    setSelectAll(!selectAll);
  };

  const handleItemToggle = (iId) => {
    setItems((prevItems) => {
      const updatedItems = { ...prevItems };
      updatedItems[iId] = !prevItems[iId];
      return updatedItems;
    });
  };

  useEffect(() => {
    if (filteredItems.length > 0) {
      const allSelected = initialItems.every((item) => items[item.iId]);
      setSelectAll(allSelected);
    } else {
      setSelectAll(false);
    }
    handleChild(items)
  }, [filteredItems, items]);

  useEffect(() => {
    // Create an array of selected item IDs
    const selectediId = Object.keys(items).filter((iId) => items[iId]);

    const selectediIdString = Object.keys(items)
      .filter((iId) => items[iId])
      .map(String);
    // Create an array of titles for the selected items
    const selectedTitles = initialItems
      .filter((item) => selectediIdString.includes(String(item.iId)))
      .map((item) => item.title);

    // Pass the selected IDs, params, and selected titles to the handler
  }, [items, params]);

  // useEffect(() => {
  //   if (searchTerm === "") {
  //     setfilteredItems(initialItems);
  //     setDisplayLimit("50")
  //   }
  // }, [searchTerm, displayLimit, initialItems]);
  return (
    <Root>
      <InputWrapper id="inputwrapperSB">
        {filteredItems && filteredItems.length > 0 && (
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={selectAll}
                onChange={handleSelectAll}
                style={{ marginLeft: "5vw" }}
              />
            }
            label={
              <span style={{ fontSize: "12px", padding: "0px" }}>
                Select All
              </span>
            }
          />
        )}
      </InputWrapper>

      <div>
        {filteredItems.slice(0, displayLimit).map((item, index) => (
          <Item key={index} style={{ height: "25px" }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={items[item.iId]}
                  onChange={() => handleItemToggle(item.iId)}
                />
              }
              label={
                <span style={{ fontSize: "12px", padding: "0px" }}>
                  {item.title}
                </span>
              }
            />
          </Item>
        ))}
        {filteredItems &&
          filteredItems.length > displayLimit &&
          displayLimit < initialItems.length && (
            <IconButton
              onClick={() => {
                setDisplayLimit((prevLimit) => prevLimit + 50); // Increase the display limit
                // Display the next set of items
              }}
            >
              +
            </IconButton>
          )}
      </div>
    </Root>
  );
});

export default SearchBox;
