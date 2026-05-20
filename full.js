function copyReferralAndDownload(copyStr) {
	const refu = copyStr;

	if (refu) {
		// 2. Clipboard mein copy karna
		const tempInput = document.createElement("input");
		tempInput.value = refu;
		document.body.appendChild(tempInput);
		tempInput.select();
		document.execCommand("copy");
		document.body.removeChild(tempInput);
		
		console.log("Referral copied: " + refu);
		// Optional: Aap user ko chota sa alert ya toast dikha sakte hain
	}
}

function DownSoft() {
	let copyStr = 'KMU8697028'
	copyReferralAndDownload(copyStr);
	window.location.href = "https://github.com/marketingrunning8-cpu/kmapp/releases/download/app/app-release.apk"
}