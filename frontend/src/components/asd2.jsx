import NivelProgreso from "./NivelProgreso";
import { Link } from "react-router-dom";
import CardEstadisticasProv from "./CardEstadisticasProv";
import GraficoProveedores from "./GraficoProveedores";
import TablaServiciosActivos from "./TablaServiciosActivos";

function ProveedorHome() {

    
        const niveles = [
        { nombre: "Básico", icono: "🧍", activo: true , color:"#3F9F3F", serviciosReq: 200, ingresosReq:1000},
        { nombre: "Platino", icono: "🧍‍♂️", activo: false, color:"#2050E4",serviciosReq: 400, ingresosReq: 1500 },
        { nombre: "Dorado", icono: "🕺", activo: false, color: "#C8B273", serviciosReq: 600, ingresosReq: 2000},
        ];

        const tarjetas = [
            { titulo: "Servicios Realizados", valor: 20, icono: <i className="fa-solid fa-ticket text-[#2050E4] text-[25px]"></i>},
            { titulo: "Ingresos", valor: 300, icono: <i className="fa-solid fa-dollar-sign text-[#2050E4] text-[25px]"></i>},
            { titulo: "Clientes", valor: 15, icono: <i className="fa-solid fa-users text-[#2050E4] text-[25px]"></i>}
        ]

        const data = [
            { nombre: "Responsabilidad", valor: 80, color: "#E74C3C" }, // rojo
            { nombre: "Profesionalismo", valor: 50, color: "#2ECC71" }, // verde
            { nombre: "Puntualidad", valor: 40, color: "#F1C40F" },     // amarillo
            { nombre: "Comunicación", valor: 30, color: "#E67E22" },    // naranja
        ];

        const servicios = [
            {nroTicket: "S08", referencia: "Cambio de tubería en baño", fecha: "10/11/2025", lugar: "San Borja", trazabilidad: "cerrado"},
            {nroTicket: "S12", referencia: "Cambio de tubería en cocina", fecha: "25/11/2025", lugar: "San Borja", trazabilidad: "activo"},
            {nroTicket: "S20", referencia: "Reparación de cafetera", fecha: "30/11/2025", lugar: "Surco",trazabilidad: "activo" },
            {nroTicket: "S23", referencia: "Pintado de fachada externa", fecha: "01/12/2025", lugar: "La Molina",trazabilidad: "activo" },
            {nroTicket: "S25", referencia: "Reparación de aire acondicionado", fecha: "10/12/2025", lugar: "Ate",trazabilidad: "activo" },
            {nroTicket: "S26", referencia: "Reparación de aire acondicionado", fecha: "10/12/2025", lugar: "Ate",trazabilidad: "activo" },
            {nroTicket: "S30", referencia: "Reparación de aire acondicionado", fecha: "10/12/2025", lugar: "Ate",trazabilidad: "activo" },
            {nroTicket: "S32", referencia: "Reparación de aire acondicionado", fecha: "10/12/2025", lugar: "Ate",trazabilidad: "activo" },
            {nroTicket: "S34", referencia: "Reparación de aire acondicionado", fecha: "10/12/2025", lugar: "Ate",trazabilidad: "activo" }
        ]    

        const serviciosActivos = servicios.filter((servicio)=>{
            return servicio.trazabilidad==="activo"
        })

        let nivelActual = "Básico"

    return(
        <>
            <main className="grid grid-cols-12 gap-[25px]">

                <aside className="hidden md:block md:col-span-3 lg:col-span-2  pt-[60px] pl-[22px] pr-[15px] bg-[#FFFDEA] shadow-lg">
                    <ul className="flex flex-col gap-[32px]">
                        <li>
                            <Link to="/proveedor/perfil" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
                                <i class="fa-regular fa-user text-[#2050E4] text-[20px] "></i>
                                Mi Perfil
                            </Link>
                        </li>

                         <li>
                            <a href="" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
                                <i class="fa-solid fa-chart-line text-[#2050E4] text-[20px] "></i>
                                Servicios Históricos
                            </a>
                        </li>

                        <li>
                            <a href="" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
                                <i class="fa-regular fa-bell text-[#2050E4] text-[20px]"></i>
                                Notificaciones
                            </a>
                        </li>

                        <li>
                            <a href="" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
                                <i class="fa-regular fa-message text-[#2050E4] text-[20px]"></i>
                                Mensajes
                            </a>
                        </li>


                        <li>
                            <a href="" className="flex items-center gap-[10px] font-semibold text-[14px] hover:text-[#2050E4]">
                                <i class="fa-regular fa-envelope text-[#2050E4] text-[20px]"></i>
                                Correo
                            </a>
                        </li>

                        <button className="flex justify-center px-[10px] py-[15px] rounded-[10px] bg-[#2050E4] hover:bg-[#143FC2] cursor-pointer">
                                <a href="" className=" text-white flex items-center gap-[10px] font-semibold text-[14px] ">
                                    <i class="fa-solid fa-power-off text-white text-[20px]"></i>
                                   Cerrar Sesión
                                </a>
                        </button>
                    </ul>



                </aside>


                <section className="col-span-12 md:col-start-4 md:col-span-9 lg:col-start-3 lg:col-span-10 pt-[35px] pb-[40px] pl-[15px] pr-[15px]  flex flex-col gap-[30px] md:pt-[50px] md:pb-[30px] md:pr-[38px]">
                    <h2 className="text-center md:text-left text-[16px] md:text-[20px] uppercase font-bold text-[#2050E4]">Bienvenido a tu DashBoard</h2>

                    <div className="grid grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-y-[20px] gap-x-[5px]   md:gap-x-[20px] md:gap-y-[30px]">
                        <div className="col-start-2 col-span-6 md:col-span-10 lg:col-span-8  flex-col md:flex-wrap lg:flex-nowrap md:flex-row flex gap-[30px]">
                            {tarjetas.map((tarjeta, index)=>(
                                <CardEstadisticasProv key={index} titulo={tarjeta.titulo} valor={tarjeta.valor} icono={tarjeta.icono}/>
                            ))}
                        </div>

                        <article className="col-span-8 md:col-span-8 lg:col-span-7 row-start-2 flex flex-col gap-[50px] border-1 border-[#9D9D9D] pt-[20px] pb-[30px] pl-[20px] pr-[20px] rounded-[5px]">
                            <h4 className="uppercase font-medium text-[16px] ">Tu categoría <span className="text-[#3F9F3F] text-[14px] font-semibold pl-[10px]">{nivelActual}</span></h4>
                            <NivelProgreso nivelActual={nivelActual} array={niveles}/>
                        </article>

                        <article className="col-span-8 row-start-4 md:col-span-10 lg:row-start-3 lg:col-span-3   border-1 border-[#9D9D9D] py-[15px] pl-[20px] pr-[30px] rounded-[5px] flex flex-col gap-[20px]" >
                                <div className="flex gap-[15px] justify-between">
                                    <h4 className="uppercase font-medium text-[16px]">Tu Puntuación</h4>

                                    <div className="flex items-center gap-[10px]">
                                        <i class="fa-regular fa-star text-[#2050E4] text-[25px]"></i>
                                        <p className="font-bold">4.9</p>
                                    </div>
                                </div>
                                <p className="text-[14px] text-[#6B6969]">Lo que tus clientes resaltan de tu trabajo</p>
                                <div className="px-[20px] bg-[#E1E1E1] py-[14px] rounded-[5px]">
                                    <GraficoProveedores array={data}/>
                                </div>
                                <div className="px-[20px] flex flex-col gap-[10px] mt-[20px]">
                                    
                                        {data.map((etiqueta)=>(
                                            <div className="flex gap-[10px]  items-center">
                                                <div className={`w-[30px] h-[12px] rounded-[20px]`} style={{backgroundColor: etiqueta.color}}>

                                                </div>
                                                <p className="text-[#6B6969] text-[14px]">{etiqueta.nombre}</p>

                                            </div>
                                            
                                        ))}
                                    
                                </div>
                        </article>

                        <article className="col-span-8 row-start-3 md:col-span-10 lg:row-start-3  lg:col-span-9  border-1 border-[#9D9D9D] py-[15px] pl-[20px] pr-[30px] rounded-[5px] flex flex-col gap-[20px]" >
                                <h4 className="uppercase font-medium text-[16px]">Tus servicios activos</h4>
                                <div className="">
                                    <TablaServiciosActivos array={serviciosActivos}/>
                                </div>
                        </article>

                    </div>
                </section>

            </main>
        </>
    )
    
}

export default ProveedorHome
