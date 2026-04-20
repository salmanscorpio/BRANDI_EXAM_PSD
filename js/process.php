<?php
if($_SERVER["REQUEST_METHOD"]=="POST"){
$name=htmlspecialchars($_POST['name']);
$email=filter_var($_POST['email'],FILTER_VALIDATE_EMAIL);
$message=htmlspecialchars($_POST['message']);

if($email){
mail("your@email.com","Message",$message);
echo "Sent";
}else{
echo "Invalid Email";
}
}
?>