<script lang="ts">
	import { onMount } from "svelte";

    type PlatformInfo = {
        displayName: string
        fileName: string
    }
    
    let platform = $state<PlatformInfo>()

    const platforms: Record<string, PlatformInfo> = {
        "Windows": { displayName: "Windows", fileName: "windows.zip" },
        "Macintosh": { displayName: "macOS", fileName: "mac.zip" },
        "Android": { displayName: "Android", fileName: "android.zip" },
        "iPhone": { displayName: "iPhone (Sideloaded)", fileName: "ios.ipa" },
        "iPad": { displayName: "iPad (Sideloaded)", fileName: "ios.ipa" },
        "Linux": { displayName: "Linux", fileName: "linux.zip" }
    };

    let { apiUrl, class: className = '' }: { apiUrl: string, class?: string } = $props();

    onMount(async () => {
        const newPlatform = Object.entries(platforms).find((plat) => navigator.userAgent.includes(plat[0]));
        
        if (!newPlatform) return;
        
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`HTTP error while fetching download! Status: ${response.status}`);
        }

        const json = await response.json()

        const release = json[0];

        const downloadUrl = release.assets.find((asset: any) => 
            asset.name === newPlatform[1].fileName
        )?.browser_download_url;

        platform = {
            displayName: newPlatform[1].displayName,
            fileName: downloadUrl
        }
    })
</script>

{#if platform}
    <a href={platform.fileName} class={className}>Download for {platform.displayName}</a>
{/if}