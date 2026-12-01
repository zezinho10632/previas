// Mesmas chaves que o initCore grava (namespaceConfig com o título '+1Ticket').
const loaderColor = localStorage.getItem('+1Ticket-initial-loader-bg') || '#FFFFFF'
const primaryColor = localStorage.getItem('+1Ticket-initial-loader-color') || '#7367F0'

if (loaderColor)
  document.documentElement.style.setProperty('--initial-loader-bg', loaderColor)
if (loaderColor)
  document.documentElement.style.setProperty('--initial-loader-bg', loaderColor)

if (primaryColor)
  document.documentElement.style.setProperty('--initial-loader-color', primaryColor)
