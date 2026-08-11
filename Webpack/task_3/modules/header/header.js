import $ from 'jquery';
import './header.css';
import logo from '../../assets/holberton-logo.jpg';

$('body').prepend('<h1>Holberton Dashboard</h1>');
$('body').prepend(`<img src="${logo}" id="logo" alt="Holberton logo" />`);
console.log('Init header');
