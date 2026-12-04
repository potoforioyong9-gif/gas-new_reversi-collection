function renderBoard(board) {
  let sheet =SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Game");

  let displayData=board.map(row => {
    return row.map(cell=>{
      if(cell ===1)return"●";
      if(cell ===2)return"○";
      return "";
    });
  });

  let range=sheet.getRange(2,2,8,8);
  range.setValues(displayData);

  range.setBackground("#2e7d32");
  range.setHorizontalAlignment("center");
  range.setVerticalAlignment("middle");
  range.setFontSize(24);
  range.setFontColor("#000000")
}
