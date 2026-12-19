$f="C:\Windows\Microsoft.NET\Framework64\v4.0.30319"
& "$f\csc.exe" /nologo /target:winexe /resource:Chrome\rules.js,rules /r:System.Net.Http.dll /r:System.Web.Extensions.dll /r:$f\WPF\WindowsBase.dll /r:$f\WPF\PresentationCore.dll /r:$f\WPF\PresentationFramework.dll /r:System.Xaml.dll Quill.cs
if($LASTEXITCODE -eq 0){(Start-Process .\Quill.exe -ArgumentList test -WindowStyle Hidden -Wait -PassThru).ExitCode}
