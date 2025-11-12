$(document).ready(function() {
  function calculateGST() {
    let amount = parseFloat($("#amount").val());
    let gst = parseFloat($("#gst").val());

    if (!isNaN(amount) && !isNaN(gst)) {
      let gstAmount = (amount * gst / 100).toFixed(2);
      let total = (amount + parseFloat(gstAmount)).toFixed(2);

      $("#actual").text(`Actual Amount: ${amount.toFixed(2)}`);
      $("#gstAmount").text(`GST: ${gstAmount}`);
      $("#total").text(`Total: ${total}`);
    }
  }

  // oninput for amount box
  $("#amount").on("input", function() {
    calculateGST();
  });

  // onchange for dropdown
  $("#gst").on("change", function() {
    calculateGST();
  });

  // onclick for reset button
  $("#reset").click(function() {
    $("#amount").val("");
    $("#gst").val("");
    $("#actual").text("Actual Amount: 0.00");
    $("#gstAmount").text("GST: 0.00");
    $("#total").text("Total: 0.00");
  });
});
