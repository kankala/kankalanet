package main

import (
	"fmt"
	"log"
	"net/http"
	"reflect"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-contrib/static"
	"github.com/gin-gonic/gin"
	"golang.org/x/sync/errgroup"
)

var (
	g errgroup.Group
)

func main() {
	fmt.Println("Hello World!")

	goServer1 := &http.Server{
		Addr:         "210.114.22.59:80",
		Handler:      goServer(),
		ReadTimeout:  5 * time.Second,
		WriteTimeout: 10 * time.Second,
	}
	// g.Go(func() error {
	// 	return goServer1.ListenAndServe()
	// })
	defer func() {
		if r := recover(); r != nil {
			var err error
			if reflect.TypeOf(r) == reflect.TypeOf("string") {
				log.Println(r)
			} else if reflect.TypeOf(r) == reflect.TypeOf(err) {
				log.Println(r.(error).Error())
			}
		}
	}()

	goServer1.ListenAndServe()

}

func goServer() http.Handler {
	//gin.SetMode(gin.ReleaseMode)
	e := gin.Default()

	e.Use(gin.Recovery())

	//e.Use(cors.Default())

	//router.Routes(e)
	configx := cors.DefaultConfig()
	configx.AllowAllOrigins = true
	configx.AllowCredentials = true
	configx.AddAllowHeaders("authorization")
	e.Use(cors.New(configx))
	//e.Use(CORSMiddleware())
	e.Use(static.Serve("/", static.LocalFile("./res/dist/res", true)))

	return e
}
