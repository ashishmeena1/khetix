class api {
    static Url: string = "http://localhost:3000";
    ft: any;

    new(){
        console.log("API is constructed...")
    }

    // ---- Crop Management ----
    getCrops(page?: number) {
        const query = page ? `?page=${page}` : "";
        return fetch(`${api.Url}/crops${query}`);
    }

    addCrop(name: string, type?: string) {
        return fetch(`${api.Url}/crops`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, type })
        });
    }

    // ---- Weather Data ----
    getCurrentWeather(location?: string) {
        const query = location ? `?location=${encodeURIComponent(location)}` : "";
        return fetch(`${api.Url}/weather/current${query}`);
    }

    getWeatherForecast(days?: number) {
        const query = days ? `?days=${days}` : "";
        return fetch(`${api.Url}/weather/forecast${query}`);
    }

    // ---- Sensor Data ----
    getSensors() {
        return fetch(`${api.Url}/sensors`);
    }

    getSensorData(id: string, from?: string, to?: string) {
        let query = "";
        if (from || to) {
            const params = new URLSearchParams();
            if (from) params.append("from", from);
            if (to) params.append("to", to);
            query = `?${params.toString()}`;
        }
        return fetch(`${api.Url}/sensors/${id}/data${query}`);
    }

    // ---- Alerts ----
    getAlerts() {
        return fetch(`${api.Url}/alerts`);
    }

    addAlert(condition: string, threshold: number) {
        return fetch(`${api.Url}/alerts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ condition, threshold })
        });
    }
}

export default api;
