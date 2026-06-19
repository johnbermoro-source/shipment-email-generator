function generateEmail(){

let template = document.getElementById("template").value;

let school = document.getElementById("school").value;
let customer = document.getElementById("customer").value;
let order = document.getElementById("order").value;
let tracking = document.getElementById("tracking").value;

let subject="";
let body="";

if(template=="shipment"){

subject=`${school} - FedEx Shipment ${tracking} from Top Score Writing`;

body=`Hello ${customer},

We are excited to inform you that your order from Top Score Writing has been shipped!

Here are the details of your shipment:

Order Number: ${order}
Shipping Carrier: FedEx
Tracking Number: ${tracking}

To track the progress of your shipment, please visit the FedEx tracking website by clicking the following link: https://www.fedex.com/en-us/tracking.html.





`;

}

else if(template=="pod"){

subject=`Proof of Delivery - ${order}`;

body=`Hello ${customer},

Attached is the Proof of Delivery for your order.

Order Number: ${order}
Tracking Number: ${tracking}

Thank you,

Charlene Gillego
Customer Service Assistant`;

}

else{

subject=`Order Confirmation - ${order}`;

body=`Hello ${customer},

Thank you for your order.

Your order has been successfully confirmed.

Order Number: ${order}

Thank you for choosing Top Score Writing.

Sincerely,

Charlene Gillego`;

}

document.getElementById("subject").value=subject;
document.getElementById("body").value=body;

}
function copySubject(){

const text = document.getElementById("subject");

text.select();
text.setSelectionRange(0,99999);

document.execCommand("copy");

alert("Subject Copied!");

}


function copyBody(){

const text = document.getElementById("body");

text.select();
text.setSelectionRange(0,99999);

document.execCommand("copy");

alert("Email Body Copied!");



}
function clearForm(){

location.reload();

}

